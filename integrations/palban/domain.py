"""Palban 0.1의 설문, 응답별 득표 집계 및 공개 규칙. HTTP나 렌더링에 의존하지 않는다."""

import copy
import hashlib
import json
import re
import secrets
import unicodedata
from collections import Counter
from difflib import SequenceMatcher
from pathlib import Path

BASE = Path(__file__).parent


class Problem(Exception):
    def __init__(self, message, status=400):
        self.message, self.status = message, status


def check(ok, msg="입력값을 확인하세요.", status=400):
    if not ok:
        raise Problem(msg, status)


def data(x):
    return json.dumps(
        x, ensure_ascii=False, separators=(",", ":"), sort_keys=True, allow_nan=False
    )


def digest(x):
    return hashlib.sha256(x.encode()).hexdigest()


def string(v, n=48):
    check(
        isinstance(v, str)
        and 0 < len(v.strip()) <= n
        and not re.search(r"[\x00-\x1f\x7f\ud800-\udfff\u202a-\u202e\u2066-\u2069]", v),
        "빈칸, 길이, 제어문자를 확인하세요.",
    )
    return v.strip()


def integer(v, low, high):
    check(type(v) is int and low <= v <= high, "숫자 범위를 확인하세요.")
    return v


def config(q):
    check(
        isinstance(q, list) and 1 <= len(q) <= 24, "조사표는 1~24문항으로 구성하세요."
    )
    out = []
    for r in q:
        check(isinstance(r, dict))
        options = r.get("choices")
        check(
            isinstance(options, list) and (len(options) == 0 or 2 <= len(options) <= 8),
            "선택지는 2~8개입니다. 주관식은 비워 두세요.",
        )
        options = [string(o, 24) for o in options]
        check(len(options) == len(set(options)), "같은 선택지가 있습니다.")
        out.append(
            dict(
                r=integer(r.get("r", min(len(out) // 4 + 1, 3)), 1, 3),
                prompt=string(r.get("prompt"), 70),
                round=string(r.get("round"), 16),
                choices=options,
            )
        )
    return out


def proposal():
    return [
        dict(limit=1, points=[10, 5, 0]),
        dict(limit=2, points=[10, 6, 3]),
        dict(limit=1, points=[20, 12, 6]),
    ]


def rank(rows, n, tie):
    higher = [v for _, v in rows if v > n]
    return 1 + len(set(higher) if tie == "dense" else higher)


def game(teams):
    return dict(
        idx=0,
        picks=None,
        revealed=[],
        scores=[0] * len(teams),
        final=False,
        misses=[],
        notice="",
    )


def initial():
    questions = config(json.loads((BASE / "questions.json").read_text(encoding="utf8")))
    teams = [f"{i + 1}팀" for i in range(6)]
    s = dict(
        stage="ready",
        rev=0,
        questions=questions,
        teams=teams,
        mode="rank",
        tie="competition",
        scale=proposal(),
        weights=[1] * len(questions),
        target=33,
        game=game(teams),
        history=[],
        approved={},
        aliases={},
        edition=secrets.token_hex(12),
    )
    return dict(settings=s, tokens={}, responses={})


def counts(d):
    s = d["settings"]
    out = [Counter() for _ in s["questions"]]
    for body in d["responses"].values():
        for j, (c, v) in enumerate(zip(out, body, strict=True)):
            c[s["aliases"].get(str(j), {}).get(v, v)] += 1
    return [sorted(c.items(), key=lambda v: (-v[1], v[0])) for c in out]


def normalized(word):
    return re.sub(r"[\W_]+", "", unicodedata.normalize("NFKC", word).casefold())


def candidates(d):
    s = d["settings"]
    result = []
    for j, rows in enumerate(counts(d)):
        free = not s["questions"][j]["choices"]
        arranged = []
        valid = [
            (v, num)
            for v, num in rows
            if not free or v in s["approved"].get(str(j), [])
        ]
        for k, (word, n) in enumerate(rows):
            hint = ""
            if free:
                for other, _ in rows[:k]:
                    a, b = normalized(word), normalized(other)
                    if a and (a == b or SequenceMatcher(None, a, b).ratio() >= 0.8):
                        hint = other
                        break
            arranged.append(
                dict(
                    word=word,
                    n=n,
                    rank=rank(valid, n, s["tie"]) if (word, n) in valid else None,
                    approved=not free or word in s["approved"].get(str(j), []),
                    hint=hint,
                )
            )
        result.append(arranged)
    return result


def admin_state(d):
    s = d["settings"]
    return {
        **{k: v for k, v in s.items() if k not in ("history", "approved", "aliases")},
        "undo": len(s["history"]),
        "total": len(d["tokens"]),
        "used": len(d["responses"]),
        "rows": candidates(d),
    }


def public_state(s):
    # 공개 전 후보, 빈도, 검수, 이력, 다음 문제는 직렬화하지 않는다.
    if s["stage"] != "show":
        return {"waiting": True}
    g = s["game"]
    common = dict(teams=s["teams"], scores=g["scores"], final=g["final"])
    if g["final"]:
        return common
    i = g["idx"]
    q = s["questions"][i]
    return dict(
        **common,
        prompt=q["prompt"],
        round=q["round"],
        number=i + 1,
        total=len(s["questions"]),
        mode=s["mode"],
        limit=s["scale"][q["r"] - 1]["limit"] if s["mode"] == "rank" else 1,
        r=q["r"],
        weight=s["weights"][i],
        revealed=g["revealed"],
        notice=g["notice"],
    )


def key(f):
    c = re.sub(r"[ -]", "", string(f.get("code"), 24)).upper()
    check(re.fullmatch("[0-9A-F]{12}", c), "참여번호 12자리를 확인하세요.", 409)
    return digest(c)


def verify(d, f, paper=False):
    k = key(f)
    check(
        d["settings"]["stage"] in (("open", "paper") if paper else ("open",)),
        "현재 접수 기간이 아닙니다.",
        409,
    )
    check(
        k in d["tokens"] and not d["tokens"][k],
        "유효하지 않거나 이미 사용한 참여번호입니다.",
        409,
    )
    return k


def ballot(d, f):
    verify(d, f)
    s = d["settings"]
    q = copy.deepcopy(s["questions"])
    for item in q:
        secrets.SystemRandom().shuffle(item["choices"])
    return dict(questions=q, edition=s["edition"])


def register(d, f, paper=False):
    # 재전송 시 같은 임의 요청 키만 확인한다. 응답 문서에는 키나 시각을 남기지 않는다.
    k = key(f)
    nonce = string(f.get("nonce"), 64)
    check(re.fullmatch("[a-f0-9]{32}", nonce), "접수 요청 키가 잘못되었습니다.")
    receipt = digest(nonce)
    if d["tokens"].get(k) == receipt:
        return dict(saved=True, replayed=True)
    verify(d, f, paper)
    s = d["settings"]
    check(
        f.get("edition") == s["edition"],
        "조사표가 변경되었습니다. 다시 인증하세요.",
        409,
    )
    answers = f.get("answers")
    check(
        isinstance(answers, list) and len(answers) == len(s["questions"]),
        "모든 문항에 응답하세요.",
    )
    values = []
    for a, v in zip(s["questions"], answers):
        v = string(v, 40)
        check(not a["choices"] or v in a["choices"], "선택지를 확인하세요.")
        values.append(v)
    d["tokens"][k] = receipt
    d["responses"][secrets.token_hex(16)] = values
    return dict(saved=True, replayed=False)


def control(d, f):
    s = d["settings"]
    check(
        f.get("rev") == s["rev"],
        "다른 조작이 먼저 반영됐습니다. 최신 상태를 불러오세요.",
        409,
    )
    a = f.get("action")
    stage = s["stage"]
    extra = {}
    q = s["questions"]
    g = s["game"]
    if a == "configure":
        check(
            stage == "ready" and not d["responses"],
            "접수 전 준비 단계에서만 수정할 수 있습니다.",
            409,
        )
        q = config(f.get("questions"))
        target = integer(f.get("target"), 1, 60)
        check(target >= len(d["tokens"]), "이미 발급한 수보다 작습니다.")
        s.update(
            questions=q,
            weights=[1] * len(q),
            target=target,
            edition=secrets.token_hex(12),
        )
    elif a == "rules":
        check(stage != "show", "경연 시작 이후에는 규칙을 바꿀 수 없습니다.", 409)
        teams = f.get("teams")
        weights = f.get("weights")
        check(isinstance(teams, list) and 2 <= len(teams) <= 8, "팀 수는 2~8개입니다.")
        teams = [string(t, 8) for t in teams]
        check(len(set(teams)) == len(teams), "팀 이름을 구분하세요.")
        check(isinstance(weights, list) and len(weights) == len(q))
        mode = f.get("mode")
        tie = f.get("tie")
        check(mode in ("rank", "votes") and tie in ("competition", "dense"))
        scale = f.get("scale")
        check(isinstance(scale, list) and len(scale) == 3)
        clean = []
        for row in scale:
            check(
                isinstance(row, dict)
                and isinstance(row.get("points"), list)
                and len(row["points"]) == 3
            )
            clean.append(
                dict(
                    limit=integer(row.get("limit"), 1, 3),
                    points=[integer(p, 0, 100) for p in row["points"]],
                )
            )
        s.update(
            mode=mode,
            tie=tie,
            scale=clean,
            teams=teams,
            weights=[integer(v, 1, 5) for v in weights],
            game=game(teams),
        )
    elif a == "mint":
        check(stage in ("ready", "open"))
        num = integer(f.get("count"), 1, 60)
        check(
            len(d["tokens"]) + num <= s["target"],
            "정원을 넘습니다. 미사용 번호를 먼저 회수하세요.",
        )
        cards = [secrets.token_hex(6).upper() for _ in range(num)]
        for code in cards:
            check(digest(code) not in d["tokens"])
            d["tokens"][digest(code)] = ""
        extra["cards"] = cards
    elif a == "revoke":
        check(stage in ("ready", "open"))
        if f.get("all") is True:
            d["tokens"] = {k: v for k, v in d["tokens"].items() if v}
        else:
            k = key(f)
            check(d["tokens"].get(k) == "", "미사용 번호만 회수할 수 있습니다.")
            del d["tokens"][k]
    elif a == "open":
        check(stage in ("ready", "paper", "closed"))
        check(
            not s["aliases"] and not any(s["approved"].values()),
            "검수 초기화 후 재개할 수 있습니다.",
        )
        check(d["tokens"], "참여증을 먼저 발급하세요.")
        s["stage"] = "open"
    elif a == "close":
        check(stage == "open")
        s["stage"] = "paper"
    elif a == "lock":
        check(stage == "paper")
        s["stage"] = "closed"
    elif a == "prepare":
        check(stage == "closed" and not d["responses"])
        s["stage"] = "ready"
    elif a == "reset_review":
        check(stage == "closed")
        s.update(aliases={}, approved={})
    elif a in ("approve", "exclude", "merge"):
        check(stage == "closed", "마감 후 경연 시작 전에 검수하세요.", 409)
        j = integer(f.get("j"), 0, len(q) - 1)
        check(not q[j]["choices"])
        old = string(f.get("word"))
        known = dict(counts(d)[j])
        check(old in known)
        approved = s["approved"].setdefault(str(j), [])
        if a == "approve" and old not in approved:
            approved.append(old)
        if a == "exclude" and old in approved:
            approved.remove(old)
        if a == "merge":
            new = string(f.get("new"))
            check(old != new and new in known, "병합할 대표 표현을 선택하세요.")
            aliases = s["aliases"].setdefault(str(j), {})
            for k, v in list(aliases.items()):
                if v == old:
                    aliases[k] = new
            aliases[old] = new
            approved.clear()
    elif a == "start":
        check(stage == "closed" and d["responses"], "접수된 응답이 필요합니다.")
        s["stage"] = "show"
    elif a == "undo":
        check(stage == "show" and s["history"], "되돌릴 동작이 없습니다.")
        s["game"] = s["history"].pop()
    elif a == "review":
        check(
            stage == "show" and not s["history"] and g == game(s["teams"]),
            "경연 시작 직후에만 돌아갈 수 있습니다.",
        )
        s["stage"] = "closed"
    elif a in ("next", "reveal", "miss", "adjust", "picks"):
        check(
            stage == "show" and not g["final"], "진행 중에만 조작할 수 있습니다.", 409
        )
        i = g["idx"]
        s["history"].append(copy.deepcopy(g))
        s["history"] = s["history"][-100:]
        g["notice"] = ""
        if a == "next":
            if i + 1 == len(q):
                g["final"] = True
            else:
                g.update(idx=i + 1, picks=None, revealed=[], misses=[])
        elif a in ("adjust", "miss"):
            t = integer(f.get("team"), 0, len(s["teams"]) - 1)
            if a == "adjust":
                g["scores"][t] = integer(f.get("score"), 0, 99999)
            else:
                g["misses"].append(t)
                g["misses"] = g["misses"][-100:]
                g["notice"] = s["teams"][t] + "  오답 · 0점"
        else:
            rows = [
                (word, n)
                for word, n in counts(d)[i]
                if q[i]["choices"] or word in s["approved"].get(str(i), [])
            ]
            rule = s["scale"][q[i]["r"] - 1]
            if a == "picks":
                check(
                    s["mode"] == "rank" and not g["revealed"],
                    "공개 후 답을 바꿀 수 없습니다.",
                    409,
                )
                picks = f.get("picks")
                check(isinstance(picks, list) and len(picks) == len(s["teams"]))
                for words in picks:
                    check(
                        isinstance(words, list)
                        and len(words) <= rule["limit"]
                        and all(isinstance(w, str) and w in dict(rows) for w in words),
                        "팀별 답변 수와 승인 여부를 확인하세요.",
                    )
                    check(
                        len(set(words)) == len(words),
                        "같은 팀이 동일한 답을 두 번 고를 수 없습니다.",
                    )
                g["picks"] = picks
            else:
                word = string(f.get("word"))
                n = dict(rows).get(word)
                check(n, "미승인 또는 없는 응답입니다.", 403)
                check(
                    not any(r["answer"] == word for r in g["revealed"]),
                    "이미 공개한 정답입니다.",
                    409,
                )
                place = rank(rows, n, s["tie"])
                if s["mode"] == "rank":
                    check(g["picks"] is not None, "팀별 답변을 확정하세요.", 409)
                    winners = [t for t, picks in enumerate(g["picks"]) if word in picks]
                    points = rule["points"][place - 1] if place <= 3 else 0
                else:
                    winners = [integer(f.get("team"), 0, len(s["teams"]) - 1)]
                    points = n * s["weights"][i]
                for t in winners:
                    g["scores"][t] += points
                g["revealed"].append(
                    dict(answer=word, count=n, rank=place, teams=winners, points=points)
                )
        while len(data(s["history"]).encode()) > 550000:
            s["history"].pop(0)
    else:
        raise Problem("알 수 없는 조작입니다.")
    s["rev"] += 1
    return {**admin_state(d), **extra}
