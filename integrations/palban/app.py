"""학급조사 × 팔반의 선택. One event per dedicated origin. Never serve this directory statically."""

import csv
import hmac
import io
import json
import os
import secrets
from pathlib import Path
from urllib.parse import urlsplit

import qrcode
from flask import Flask, Response, request, send_from_directory, session
from werkzeug.exceptions import HTTPException

from domain import (
    BASE,
    Problem,
    admin_state,
    ballot,
    check,
    control,
    data,
    digest,
    key,
    register,
)
from storage import Cloud, Local

LIVE = os.getenv("EVENT_LIVE") == "1"
CLOUD = os.getenv("EVENT_STORE") == "firestore"
REMOTE = os.getenv("VERCEL") == "1"
MODE = "live" if LIVE else "rehearsal"
URL = os.getenv("EVENT_URL", "").rstrip("/")
ADMIN = os.getenv("EVENT_ADMIN") or secrets.token_urlsafe(21)
TLS = URL.startswith("https://")
if REMOTE and not CLOUD:
    raise RuntimeError("Vercel requires Firestore")
if LIVE or REMOTE:
    if not (
        TLS
        and len(os.getenv("EVENT_ADMIN", "")) >= 20
        and len(os.getenv("EVENT_SECRET", "")) >= 32
    ):
        raise RuntimeError(
            "Set HTTPS EVENT_URL, EVENT_ADMIN (20+) and EVENT_SECRET (32+)"
        )
if URL and (
    urlsplit(URL).scheme not in ("https", "http")
    or not urlsplit(URL).hostname
    or urlsplit(URL).path
    or urlsplit(URL).query
):
    raise RuntimeError("Use an origin without a path")
root = Path(os.getenv("EVENT_DATA", BASE / "private"))
if not CLOUD:
    root.mkdir(exist_ok=True, parents=True, mode=0o700)


def local_secret():
    p = root / (MODE + ".key")
    if not p.exists():
        with p.open("x") as f:
            f.write(secrets.token_hex(32))
        p.chmod(0o600)
    return p.read_text().strip()


SECRET = os.environ.get("EVENT_SECRET") or (
    local_secret() if not CLOUD else os.environ["EVENT_SECRET"]
)


def sign(x):
    return hmac.new(SECRET.encode(), (MODE + "|" + x).encode(), "sha256").hexdigest()


admin_tag = sign("session|" + ADMIN)
db = Cloud(LIVE) if CLOUD else Local(root / (MODE + ".db"))
app = Flask(__name__, static_folder=None)
app.config.update(
    SECRET_KEY=sign("cookie"),
    SESSION_COOKIE_NAME="palban_" + MODE,
    SESSION_COOKIE_HTTPONLY=True,
    SESSION_COOKIE_SECURE=TLS,
    SESSION_COOKIE_SAMESITE="Strict",
    PERMANENT_SESSION_LIFETIME=4 * 3600,
    SESSION_REFRESH_EACH_REQUEST=False,
    MAX_CONTENT_LENGTH=2100000,
)
app.json.ensure_ascii = False


def auth():
    check(session.get("auth") == admin_tag, "관리자 인증이 필요합니다.", 401)


@app.errorhandler(Problem)
def problem(e):
    return {"error": e.message}, e.status


@app.errorhandler(Exception)
def failure(e):
    if isinstance(e, HTTPException):
        return {"error": "요청 형식이나 경로를 확인하세요."}, e.code
    app.logger.error("Request failed: %s", type(e).__name__)
    return {
        "error": "서버 저장 또는 조회에 실패했습니다. 연결을 확인하고 재시도하세요."
    }, 503


@app.before_request
def protect():
    if request.method == "POST":
        origin = request.headers.get("Origin")
        check(
            not origin or origin == (URL or request.host_url.rstrip("/")),
            "접속 주소를 확인하세요.",
            403,
        )
        check(
            request.headers.get("X-Palban") == "1" and request.is_json,
            "허용되지 않은 요청입니다.",
            403,
        )
        check(isinstance(request.json, dict))


@app.after_request
def headers(res):
    res.headers.update(
        {
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff",
            "Referrer-Policy": "no-referrer",
            "X-Frame-Options": "DENY",
            "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
            "Content-Security-Policy": "default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
        }
    )
    if request.path.startswith("/assets/"):
        res.headers["Cache-Control"] = "public, max-age=0, must-revalidate"
    return res


@app.get("/")
@app.get("/admin")
@app.get("/host")
@app.get("/paper")
@app.get("/board")
def page():
    return send_from_directory(BASE / "public", "index.html")


@app.get("/assets/<path:file>")
def assets(file):
    return send_from_directory(BASE / "public", file)


@app.get("/api/info")
def info():
    return dict(
        mode=MODE,
        open=db.run(lambda d: d["settings"]["stage"] == "open", keys=["settings"]),
    )


@app.get("/state")
def state():
    return db.run(lambda d: d["board"], keys=["board"])


@app.post("/api/login")
def login():
    db.throttle("login", 12)
    pwd = request.json.get("password")
    check(
        isinstance(pwd, str) and hmac.compare_digest(digest(pwd), digest(ADMIN)),
        "암호가 맞지 않습니다.",
        403,
    )
    session.clear()
    session.permanent = True
    session["auth"] = admin_tag
    return dict(ok=True)


@app.post("/api/logout")
def logout():
    session.clear()
    return dict(ok=True)


@app.post("/api/ballot")
def issue():
    f = request.json

    def read(d):
        k = key(f)
        tag = sign("draft|" + k)[:24]
        if (
            d["tokens"].get(k)
            and isinstance(f.get("nonce"), str)
            and digest(f["nonce"]) == d["tokens"][k]
        ):
            return dict(saved=True, tag=tag, edition=d["settings"]["edition"])
        return dict(**ballot(d, f), tag=tag)

    try:
        return db.run(read, keys=["settings", "tokens"])
    except Problem:
        db.throttle("badCodes", 90)
        raise


@app.post("/api/submit")
@app.post("/api/paper")
def submit():
    paper = request.path.endswith("/paper")
    if paper:
        auth()
    f = request.json
    try:
        return db.run(lambda d: register(d, f, paper), True)
    except Problem:
        db.throttle("badCodes", 90)
        raise


@app.get("/api/admin")
def admin():
    auth()
    return db.run(admin_state)


@app.post("/api/control")
def command():
    auth()
    f = request.json
    if LIVE and f.get("action") in ("open", "start"):
        check(f.get("confirmed") is True, "실제 운영안 확인이 필요합니다.")
    return db.run(lambda d: control(d, f), True)


def safe_cell(x):
    return (
        "'" + x
        if isinstance(x, str) and x.lstrip().startswith(("=", "-", "+", "@"))
        else x
    )


def file(body, typ, name):
    return Response(
        body,
        content_type=typ,
        headers={"Content-Disposition": f'attachment; filename="{name}"'},
    )


@app.get("/stats.csv")
def stats():
    auth()
    a = db.run(admin_state)
    f = io.StringIO()
    w = csv.writer(f)
    w.writerow(["번호", "문항", "응답", "빈도", "검수 후 순위", "공개 가능"])
    for j, rows in enumerate(a["rows"]):
        for row in rows:
            w.writerow(
                [
                    j + 1,
                    safe_cell(a["questions"][j]["prompt"]),
                    safe_cell(row["word"]),
                    row["n"],
                    row["rank"],
                    int(row["approved"]),
                ]
            )
    return file(
        "\ufeff" + f.getvalue(), "text/csv; charset=utf-8", MODE + "-counts.csv"
    )


@app.get("/api/backup")
def backup():
    auth()
    payload = db.run(lambda d: data(dict(format=2, mode=MODE, event=d)))
    return file(
        data(dict(payload=payload, signature=sign("backup|" + payload))),
        "application/json",
        MODE + "-backup.json",
    )


@app.post("/api/restore")
def restore():
    auth()
    f = request.json
    payload = f.get("payload")
    check(
        isinstance(payload, str) and sign("backup|" + payload) == f.get("signature"),
        "백업의 서명·모드·복구 키를 확인하세요.",
    )
    b = json.loads(payload)
    check(b["format"] == 2 and b["mode"] == MODE)

    def apply(d):
        current = d["settings"]
        check(
            current["rev"] == f.get("rev") and len(d["responses"]) == f.get("used"),
            "접수 또는 설정이 변경되었습니다. 다시 확인하세요.",
            409,
        )
        old = b["event"]
        check(
            all(old["responses"].get(k) == v for k, v in d["responses"].items()),
            "새 응답을 잃을 수 있어 복구를 중단했습니다. 빈 저장소에서 복원하세요.",
            409,
        )
        old["settings"]["rev"] = max(current["rev"], old["settings"]["rev"]) + 1
        d.update(old)
        return admin_state(d)

    return db.run(apply, True)


@app.get("/qr.png")
def qr():
    buf = io.BytesIO()
    qrcode.make((URL or request.host_url.rstrip("/")) + "/").save(buf, format="PNG")
    return Response(buf.getvalue(), mimetype="image/png")


if __name__ == "__main__":
    from waitress import serve

    port = int(os.getenv("EVENT_PORT", 8765))
    host = os.getenv("EVENT_HOST", "127.0.0.1")
    print(MODE, URL or f"http://{host}:{port}", flush=True)
    if not os.getenv("EVENT_ADMIN"):
        print("리허설 관리자 임시 암호", ADMIN, flush=True)
    serve(
        app,
        host=host,
        port=port,
        threads=12,
        channel_timeout=40,
        max_request_body_size=2200000,
        clear_untrusted_proxy_headers=True,
    )
