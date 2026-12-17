"""One atomic transaction over event settings, anonymous ballots and separate participation proofs."""

import contextlib
import json
import os
import sqlite3
import threading
import time

from domain import check, data, initial, public_state

PARTS = ("settings", "tokens", "responses")


def encode(d):
    out = {k: data(d[k]) for k in PARTS}
    out["board"] = data(public_state(d["settings"]))
    check(
        all(len(v.encode()) < 950000 for v in out.values()), "저장 한도를 넘었습니다."
    )
    return out


def limited(old, n):
    now = int(time.time())
    items = [t for t in old if t > now - 60]
    check(len(items) < n, "시도가 많습니다. 1분 뒤 다시 시도하세요.", 429)
    return items + [now]


class Local:
    def __init__(self, path):
        self.path = path
        with self.conn(True) as db:
            db.execute(
                "CREATE TABLE IF NOT EXISTS event (id TEXT PRIMARY KEY, body TEXT NOT NULL)"
            )
            check(
                not db.execute(
                    "SELECT name FROM sqlite_master WHERE name='responses'"
                ).fetchone(),
                "0.1 원본 DB는 별도 보관하세요. 새 DB 경로가 필요합니다.",
            )
            db.executemany(
                "INSERT OR IGNORE INTO event VALUES (?,?)", encode(initial()).items()
            )

    @contextlib.contextmanager
    def conn(self, write):
        db = sqlite3.connect(self.path, timeout=15)
        try:
            with db:
                db.execute("BEGIN IMMEDIATE" if write else "BEGIN")
                yield db
        finally:
            db.close()

    def run(self, fn, write=False, keys=PARTS):
        with self.conn(write) as db:
            d = {
                k: json.loads(
                    db.execute("SELECT body FROM event WHERE id=?", (k,)).fetchone()[0]
                )
                for k in keys
            }
            result = fn(d)
            if write:
                db.executemany(
                    "UPDATE event SET body=:body WHERE id=:key",
                    [dict(key=k, body=v) for k, v in encode(d).items()],
                )
            return result

    def throttle(self, k, n):
        with self.conn(True) as db:
            row = db.execute("SELECT body FROM event WHERE id=?", (k,)).fetchone()
            db.execute(
                "INSERT OR REPLACE INTO event VALUES (?,?)",
                (k, data(limited(json.loads(row[0]) if row else [], n))),
            )


class Cloud:
    def __init__(self, live):
        from google.cloud import firestore
        from google.oauth2 import service_account

        self.fs = firestore
        self.writer = threading.Lock()
        if os.getenv("FIRESTORE_EMULATOR_HOST"):
            check(not live)
            self.db = firestore.Client(
                project="demo-palban" + os.getenv("TEST_SUFFIX", "")
            )
        else:
            cred = service_account.Credentials.from_service_account_info(
                json.loads(os.environ["EVENT_SERVICE_ACCOUNT"])
            )
            check(cred.project_id == os.environ["EVENT_PROJECT_ID"], "프로젝트 불일치")
            self.db = firestore.Client(project=cred.project_id, credentials=cred)
        self.docs = self.db.collection(
            "palbanLive2026" if live else "palbanRehearsal2026"
        )

    def run(self, fn, write=False, keys=PARTS):
        @self.fs.transactional
        def task(tx):
            refs = [self.docs.document(k) for k in keys]
            rows = {
                r.id: r.to_dict()["body"]
                for r in self.db.get_all(refs, transaction=tx)
                if r.exists
            }
            self_initialized = bool(rows)
            if not rows:
                rows = encode(initial())
            check(all(k in rows for k in keys), "저장소 확인이 필요합니다.", 503)
            d = {k: json.loads(rows[k]) for k in keys}
            result = fn(d)
            if write:
                for k, v in encode(d).items():
                    if k == "board" or v != rows.get(k) or not self_initialized:
                        tx.set(self.docs.document(k), dict(body=v))
            return result

        with self.writer if write else contextlib.nullcontext():
            return task(self.db.transaction(max_attempts=15, read_only=not write))

    def throttle(self, k, n):
        ref = self.docs.document(k)

        @self.fs.transactional
        def task(tx):
            old = ref.get(transaction=tx)
            tx.set(ref, dict(times=limited(old.get("times") if old.exists else [], n)))

        task(self.db.transaction(max_attempts=10))
