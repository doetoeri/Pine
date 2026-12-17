"""Run only against an isolated, temporary process. Never connects to a live project."""

import concurrent.futures as pool
import json
import os
import pathlib
import secrets
import subprocess
import sys
import tempfile
import time
from contextlib import contextmanager

import requests

ROOT = pathlib.Path(__file__).resolve().parents[1]
url = "http://127.0.0.1:" + os.getenv("TEST_PORT", "18876")
pwd = secrets.token_hex(16)
suffix = secrets.token_hex(4)


@contextmanager
def server(path, cloud=False):
    env = {
        k: v
        for k, v in os.environ.items()
        if not (k.startswith("EVENT_") or k.startswith("VERCEL"))
    }
    if cloud:
        assert env["FIRESTORE_EMULATOR_HOST"].startswith("127.0.0.1:")
        env.update(
            TEST_SUFFIX=suffix, EVENT_STORE="firestore", EVENT_SECRET="test" * 10
        )
    env.update(EVENT_DATA=path, EVENT_ADMIN=pwd, EVENT_PORT=url.split(":")[-1])
    p = subprocess.Popen([sys.executable, "app.py"], cwd=ROOT, env=env)
    try:
        for i in range(200):
            try:
                if requests.get(url + "/state", timeout=5).ok:
                    break
            except requests.RequestException:
                pass
            time.sleep(0.05)
        else:
            raise RuntimeError("startup")
        yield
    finally:
        p.terminate()
        p.wait()


def req(route, body=None, status=200, client=requests):
    r = client.request(
        "GET" if body is None else "POST",
        url + route,
        json=body,
        headers={"X-Palban": "1"},
        timeout=55,
    )
    assert r.status_code == status, (route, r.status_code, status, r.text[:180])
    return r.json() if "json" in r.headers["Content-Type"] else r.text


def login():
    a = requests.Session()
    req("/api/login", dict(password=pwd), client=a)
    return a


def run(path, cloud):
    with server(path, cloud):
        for r in ["/api/admin", "/stats.csv", "/api/backup"]:
            req(r, status=401)
        for r in ["/api/control", "/api/paper", "/api/restore"]:
            req(r, {}, 401)
        for r in ["/questions.json", "/private/rehearsal.db", "/received"]:
            req(r, status=404)
        req("/api/login", dict(password="x"), 403)
        assert (
            requests.post(
                url + "/api/login",
                json={"password": pwd},
                headers={"X-Palban": "1", "Origin": "https://invalid.example"},
            ).status_code
            == 403
        )
        a = login()

        def get():
            return req("/api/admin", client=a)

        def send(action, status=200, **kw):
            return req(
                "/api/control", {"action": action, "rev": get()["rev"], **kw}, status, a
            )

        start = get()
        assert start["used"] == 0 and len(start["questions"]) == 12
        old = send("mint", count=1)["cards"][0]
        send("revoke", code=old)
        send("configure", questions=start["questions"], target=33)
        codes = send("mint", count=33)["cards"]
        s = send("open")
        req("/api/ballot", dict(code=old), 409)
        assert req("/state") == {"waiting": True}
        send("configure", 409, questions=[], target=12)

        def body(i):
            answers = [
                q["choices"][0 if i < 13 else 1 if i < 26 else 2]
                if q["choices"]
                else ("비밀응답" if i != 32 or q["r"] != 1 else "비밀 응답")
                for q in s["questions"]
            ]
            return dict(
                edition=s["edition"],
                nonce=secrets.token_hex(16),
                code=codes[i],
                answers=answers,
            )

        jobs = [body(i) for i in range(33)]
        req("/api/submit", {**jobs[0], "answers": [""] * 12}, 400)
        t = time.perf_counter()

        def submit(x):
            return requests.post(
                url + "/api/submit", json=x, headers={"X-Palban": "1"}, timeout=65
            ).status_code

        with pool.ThreadPoolExecutor(40) as ex:
            results = list(ex.map(submit, jobs + [body(0) for _ in range(6)]))
        assert results.count(200) == 33 and results.count(409) == 6, results
        print(
            f"PASS {33} simultaneous ballots + 6 conflicting requests in {time.perf_counter() - t:.2f}s",
            flush=True,
        )
        assert get()["used"] == 33 and req("/api/submit", jobs[3])["replayed"]
        req("/api/submit", body(4), 409)
        send("close")
        req("/api/submit", body(3), 409)
        send("lock")
        assert get()["rows"][3][1]["hint"] == "비밀응답"
        send("merge", j=3, word="비밀 응답", new="비밀응답")
        for j in (3, 7, 11):
            send("approve", j=j, word="비밀응답")
        s = send("start")
        backup = req("/api/backup", client=a)
        snap = json.loads(backup["payload"])["event"]
        assert len(snap["tokens"]) == len(snap["responses"]) == 33
        assert all(
            job["code"] not in backup["payload"]
            and job["nonce"] not in backup["payload"]
            for job in jobs
        )
        assert all(isinstance(v, list) for v in snap["responses"].values())
        assert "비밀응답,33" in req("/stats.csv", client=a)
        expect = [0] * 6
        for i in range(12):
            b = req("/state")
            assert (
                b["number"] == i + 1
                and b["revealed"] == []
                and all(
                    k not in b
                    for k in (
                        "rows",
                        "questions",
                        "picks",
                        "approved",
                        "choices",
                        "history",
                    )
                )
            )
            assert "비밀응답" not in str(b)
            rows = s["rows"][i]
            vals = [r["word"] for r in rows]
            if len(rows) > 1:
                assert [r["rank"] for r in rows] == [1, 1, 3]
                assert [r["n"] for r in rows] == [13, 13, 7]
            if i == 4:
                send("picks", 400, picks=[[vals[0], vals[0]]] + [[]] * 5)
            picks = [vals[: b["limit"]], vals[:1], vals[2:], [], [], []]
            s = send("picks", picks=picks)
            assert req("/state") == b
            for j, w in enumerate(vals):
                rev = s["rev"]
                s = send("reveal", word=w)
                if not i and not j:
                    req("/api/control", {"action": "next", "rev": rev}, 409, a)
                    send("reveal", 409, word=w)
                b = req("/state")
                assert len(b["revealed"]) == j + 1 and all(
                    h not in [x["answer"] for x in b["revealed"]] for h in vals[j + 1 :]
                )
                pts = ((10, 5, 0), (10, 6, 3), (20, 12, 6))[i // 4][2 if j == 2 else 0]
                for idx, p in enumerate(picks):
                    if w in p:
                        expect[idx] += pts
                assert b["scores"] == expect, (b, expect)
            send("adjust", team=4, score=99)
            assert req("/state")["scores"][4] == 99
            send("undo")
            assert req("/state")["scores"] == expect
            s = send("next")
        assert req("/state") == dict(teams=s["teams"], scores=expect, final=True)
        print("PASS 3 rounds, 12 questions, ties 1/1/3, 2 picks, undo, final", expect)
    with server(path, cloud):
        assert req("/state")["scores"] == expect
        a = login()
        req(
            "/api/restore",
            {**backup, "rev": get()["rev"], "used": 33, "signature": "bad"},
            400,
            a,
        )
        req("/api/restore", {**backup, "rev": get()["rev"], "used": 33}, client=a)
        assert req("/state")["scores"] == [0] * 6
        s = send("review")
        send("exclude", word="비밀응답", j=3)
        send(
            "rules",
            mode="votes",
            tie="dense",
            scale=s["scale"],
            weights=[1] * 12,
            teams=s["teams"],
        )
        s = send("start")
        assert s["rows"][0][2]["rank"] == 2
        s = send("reveal", word=s["rows"][0][0]["word"], team=3)
        assert s["game"]["scores"][3] == 13
        for i in range(3):
            send("next")
        send("reveal", 403, word="비밀응답", team=1)
        assert "비밀응답" not in str(req("/state"))
        req("/api/logout", {}, client=a)
        req("/api/admin", status=401, client=a)
        print(
            "PASS votes mode, approval barrier, restart, signed backup, CSV, access, logout"
        )


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as p:
        run(p, "--emulator" in sys.argv)
