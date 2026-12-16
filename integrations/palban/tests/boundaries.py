"""Additional checks on disposable local data. No HTTP listener or remote credentials."""

import importlib
import os
import secrets
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
with tempfile.TemporaryDirectory() as loc:
    os.environ.update(
        EVENT_DATA=loc,
        EVENT_LIVE="0",
        EVENT_STORE="local",
        VERCEL="0",
        EVENT_URL="https://localhost",
        EVENT_SECRET=secrets.token_hex(24),
        EVENT_ADMIN=secrets.token_hex(16),
    )
    import app

    def post(path, payload, status=200):
        r = web.post(
            "/api/" + path,
            json=payload,
            base_url="https://localhost",
            headers={"X-Palban": "1"},
        )
        assert r.status_code == status, (r.status_code, r.get_json())
        return r.get_json()

    def get(path):
        return web.get(path, base_url="https://localhost")

    def admin():
        return get("/api/admin").get_json()

    def act(action, **kw):
        return post("control", dict(action=action, rev=admin()["rev"], **kw))

    web = app.app.test_client()
    post("login", {"password": app.ADMIN})
    questions = [
        dict(prompt="첫 문항", choices=[], r=1, round="한글"),
        dict(prompt="두 번째", choices=["가", "나"], r=3, round="보기"),
    ]
    act("configure", questions=questions, target=3)
    codes = act("mint", count=3)["cards"]
    st = act("open")
    doc = post("ballot", dict(code=codes[0]))
    assert doc["questions"][0]["choices"] == []
    backup = get("/api/backup").get_json()
    first = dict(
        code=codes[0],
        edition=doc["edition"],
        nonce=secrets.token_hex(16),
        answers=["=텍스트", "가"],
    )
    post("submit", dict(first, edition="wrong"), 409)
    post("submit", dict(first, answers=["가", "새 선택지"]), 400)
    assert admin()["used"] == 0
    post("submit", first)
    assert post("ballot", dict(code=codes[0], nonce=first["nonce"]))["saved"]
    assert "'=텍스트" in get("/stats.csv").text
    post("restore", dict(backup, used=1, rev=st["rev"]), 409)
    act("close")
    another = dict(first, code=codes[1], nonce=secrets.token_hex(16))
    post("submit", another, 409)
    post("paper", another)
    post("paper", dict(another, nonce=secrets.token_hex(16)), 409)
    act("lock")
    act("start")
    assert "텍스트" not in get("/state").text and "두 번째" not in get("/state").text
    os.environ["EVENT_LIVE"] = "1"
    importlib.reload(app)
    web = app.app.test_client()
    post("login", {"password": app.ADMIN})
    assert admin()["used"] == admin()["total"] == 0 and admin()["stage"] == "ready"
    post("restore", dict(backup, used=0, rev=0), 400)
    act("mint", count=1)
    post("control", dict(action="open", rev=admin()["rev"]), 400)
    act("open", confirmed=True)
    post("ballot", dict(code=codes[2]), 409)
    print(
        "PASS edited types/count, CSV escaping, anonymous receipts, invalid option, restore loss prevention, paper gate, mode/key isolation, live confirmation on temporary data"
    )
