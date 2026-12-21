import { createHash, randomUUID } from "node:crypto";
import questions from "./palban-questions.json" with { type: "json" };

export function check(ok, message = "입력 내용을 확인하세요.", status = 400) {
  if (!ok)
    throw Object.assign(new Error(message), { status, eventError: true });
}
const clone = structuredClone;
const normalize = (value) =>
  value.normalize("NFKC").toLowerCase().replace(/\s+/g, "");
const hash = (value) => createHash("sha256").update(value).digest("hex");
function word(value, max = 40) {
  check(
    typeof value === "string" &&
      value.trim().length > 0 &&
      value.trim().length <= max,
  );
  return value.trim();
}
function integer(n, a, b) {
  check(Number.isInteger(n) && n >= a && n <= b);
  return n;
}
export function initial() {
  return {
    setup: {
      rev: 0,
      edition: randomUUID(),
      stage: "ready",
      slide: null,
      questions: clone(questions),
      teams: Array.from({ length: 6 }, (_, i) => ({
        name: `${i + 1}팀`,
        uid: "",
      })),
      scale: [
        { limit: 1, points: [10, 5, 0] },
        { limit: 2, points: [10, 6, 3] },
        { limit: 1, points: [20, 12, 6] },
      ],
      tie: "competition",
      mode: "rank",
      weights: questions.map(() => 1),
      review: {},
      sheets: {},
      game: { round: 1, index: 0, shown: [], scores: Array(6).fill(0) },
      history: [],
    },
    receipts: {},
    ballots: {},
  };
}
function validate(answers, qs) {
  check(
    Array.isArray(answers) && answers.length === qs.length,
    "모든 문항에 답해 주세요.",
  );
  return answers.map((a, i) => {
    const value = word(a);
    check(
      !qs[i].choices.length || qs[i].choices.includes(value),
      "보기 중에서 골라 주세요.",
    );
    return value;
  });
}
function identity(s, actor) {
  return hash(s.edition + "|" + actor.uid);
}
function missingParticipants(d, roster) {
  return roster.filter(
    (person) =>
      person.uid &&
      person.classKey === "1-8" &&
      person.status === "ACTIVE" &&
      !d.receipts[identity(d.setup, person)],
  );
}
export function surveyView(d, actor) {
  const s = d.setup;
  const saved = !!d.receipts[identity(s, actor)];
  return {
    saved,
    open: s.stage === "survey",
    edition: s.edition,
    questions: !saved && s.stage === "survey" ? s.questions : [],
  };
}
function submitSurvey(d, actor, body, paper) {
  const s = d.setup;
  check(
    s.edition === body.edition,
    "조사표가 변경되었습니다. 새로고침하세요.",
    409,
  );
  const key = identity(s, actor);
  const nonce = word(body.nonce, 64);
  if (d.receipts[key]) {
    check(d.receipts[key] === hash(nonce), "이미 제출한 계정입니다.", 409);
    return { saved: true };
  }
  check(
    s.stage === "survey" || (paper && s.stage === "review"),
    "접수가 마감되었습니다.",
    409,
  );
  check(Object.keys(d.ballots).length < 33, "33명 접수가 완료되었습니다.", 409);
  const values = validate(body.answers, s.questions);
  d.ballots[randomUUID()] = values;
  d.receipts[key] = hash(nonce);
  return { saved: true };
}
export function results(d) {
  const s = d.setup;
  return s.questions.map((q, i) => {
    const raw = new Map();
    for (const ballot of Object.values(d.ballots)) {
      const v = ballot[i];
      raw.set(v, (raw.get(v) || 0) + 1);
    }
    const totals = new Map();
    const rows = Array.from(raw, ([value, n]) => {
      const name = q.choices.length
        ? value
        : (s.review[i]?.[hash(value)] ?? "");
      if (name) totals.set(name, (totals.get(name) || 0) + n);
      return { value, n, name };
    });
    rows.sort((a, b) => a.value.localeCompare(b.value, "ko"));
    const ranked = Array.from(totals, ([name, n]) => ({ name, n })).sort(
      (a, b) => b.n - a.n || a.name.localeCompare(b.name, "ko"),
    );
    for (const row of ranked) {
      const above = ranked.filter((v) => v.n > row.n);
      row.rank =
        1 +
        (s.tie === "dense"
          ? new Set(above.map((v) => v.n)).size
          : above.length);
    }
    return { rows, ranked };
  });
}
const roundStart = (s) => (s.game.round - 1) * 4;
function currentSheet(s, index) {
  return s.sheets[s.game.round]?.[index];
}
function submitted(s, index) {
  const answers = currentSheet(s, index)?.answers;
  return answers?.length === 4 && answers.every((picks) => picks.length > 0);
}
function limit(s) {
  return s.mode === "votes" ? 1 : s.scale[s.game.round - 1].limit;
}
export function teamView(s, actor) {
  const team = s.teams.findIndex((t) => t.uid === actor.uid);
  check(team !== -1, "이번 라운드의 팀 대표 계정으로 접속해 주세요.", 403);
  const saved = currentSheet(s, team);
  const open = s.stage === "collect";
  return {
    edition: s.edition,
    team: s.teams[team].name,
    round: s.game.round,
    open,
    limit: limit(s),
    stage: s.stage,
    version: saved?.version || 0,
    submitted: submitted(s, team),
    answers: saved?.answers || [],
    questions: open ? s.questions.slice(roundStart(s), roundStart(s) + 4) : [],
  };
}
function validatePicks(s, index, values) {
  check(
    Array.isArray(values) && values.length === limit(s),
    `문제마다 답 ${limit(s)}개를 입력하세요.`,
  );
  const picks = values.map((v) => word(v));
  const choices = s.questions[index].choices;
  check(
    !choices.length || picks.every((p) => choices.includes(p)),
    "보기에서 답을 선택하세요.",
  );
  check(
    new Set(picks.map(normalize)).size === picks.length,
    "같은 문제에는 서로 다른 답을 적어 주세요.",
  );
  return picks;
}
function submitTeam(s, actor, body) {
  const index = s.teams.findIndex((t) => t.uid === actor.uid);
  check(index >= 0, "팀 대표만 제출할 수 있습니다.", 403);
  check(
    body.edition === s.edition,
    "조사가 변경되었습니다. 팀 대표 화면을 새로고침하세요.",
    409,
  );
  const round = s.game.round;
  check(body.round === round, "라운드가 변경되었습니다.", 409);
  const before = currentSheet(s, index);
  const nonce = word(body.nonce, 64);
  if (before?.nonce === nonce) return teamView(s, actor);
  check(s.stage === "collect", "라운드가 마감되었습니다.", 409);
  check(
    (before?.version || 0) === body.version,
    "다른 창에서 수정했습니다. 새로고침하세요.",
    409,
  );
  check(Array.isArray(body.answers) && body.answers.length === 4);
  const answers = body.answers.map((values, j) =>
    validatePicks(s, roundStart(s) + j, values),
  );
  s.sheets[round] ??= {};
  s.sheets[round][index] = { answers, version: body.version + 1, nonce };
  return teamView(s, actor);
}
function recordTeamPicks(s, body, index) {
  check(body.index === index, "표시 중인 문항이 바뀌었습니다.", 409);
  check(
    Array.isArray(body.edits) &&
      body.edits.length > 0 &&
      body.edits.length <= s.teams.length,
  );
  const seen = new Set();
  const next = body.edits.map((edit) => {
    check(edit && typeof edit === "object");
    const team = integer(edit.team, 0, s.teams.length - 1);
    check(!seen.has(team));
    seen.add(team);
    const old = currentSheet(s, team);
    const version = old?.version ?? 0;
    check(
      version === edit.version,
      `${s.teams[team].name} 답안이 변경되었습니다. 진행석을 새로고침하세요.`,
      409,
    );
    const answers = old
      ? [...old.answers]
      : Array.from({ length: 4 }, () => []);
    answers[index % 4] =
      Array.isArray(edit.picks) && !edit.picks.length
        ? []
        : validatePicks(s, index, edit.picks);
    return [team, { answers, version: version + 1, nonce: randomUUID() }];
  });
  const sheets = (s.sheets[s.game.round] ??= {});
  for (const [team, sheet] of next) sheets[team] = sheet;
}
export function board(s) {
  const g = s.game;
  if (s.slide !== null)
    return {
      rules: {
        slide: s.slide,
        scale: s.scale,
        mode: s.mode,
        tie: s.tie,
        teams: s.teams.length,
        rounds: [4, 4, 4],
        multipliers: [...new Set(s.weights)],
      },
    };
  const view = {
    stage: s.stage,
    round: g.round,
    teams: s.teams.map((t) => t.name),
    scores: g.scores,
    submitted: s.teams.map((_, i) => submitted(s, i)),
  };
  if (s.cue) {
    view.cue = s.cue;
    return view;
  }
  if (["collect", "reveal"].includes(s.stage)) {
    const index =
      s.stage === "collect" ? (g.collectIndex ?? roundStart(s)) : g.index;
    Object.assign(view, {
      index,
      prompt: s.questions[index].prompt,
      choices: s.questions[index].choices,
    });
    if (s.stage === "collect") view.limit = limit(s);
    else {
      view.shown = g.shown;
      view.teamPicks = s.teams.map(
        (_, i) => currentSheet(s, i)?.answers[index % 4] ?? [],
      );
    }
  }
  return view;
}
function configure(s, b, roster) {
  check(Array.isArray(b.teams) && b.teams.length === 6);
  const teams = b.teams.map((t) => ({
    name: word(t.name, 10),
    uid: t.uid ? word(t.uid, 128) : "",
  }));
  const ids = teams.map((t) => t.uid).filter(Boolean);
  check(
    ids.every((id) => roster.some((p) => p.uid === id)) &&
      new Set(ids).size === ids.length,
    "대표는 팀마다 다른 8반 계정으로 정하세요.",
  );
  check(new Set(teams.map((t) => t.name)).size === 6, "팀 이름이 겹칩니다.");
  s.teams = teams;
}
function configureRules(s, b) {
  check(
    ["ready", "survey", "review"].includes(s.stage),
    "경연 중에는 규칙을 바꿀 수 없습니다.",
  );
  check(
    ["votes", "rank"].includes(b.mode) &&
      ["dense", "competition"].includes(b.tie),
  );
  check(
    Array.isArray(b.scale) &&
      b.scale.length === 3 &&
      Array.isArray(b.weights) &&
      b.weights.length === 12,
  );
  s.scale = b.scale.map((r) => {
    check(Array.isArray(r.points) && r.points.length === 3);
    return {
      limit: integer(r.limit, 1, 3),
      points: r.points.map((p) => integer(p, 0, 100)),
    };
  });
  s.weights = b.weights.map((n) => integer(n, 1, 5));
  s.mode = b.mode;
  s.tie = b.tie;
}
function remember(s) {
  s.history.push({ stage: s.stage, game: clone(s.game) });
  while (s.history.length > 100 || JSON.stringify(s.history).length > 95000)
    s.history.shift();
}
function reveal(d, b) {
  const s = d.setup,
    g = s.game,
    i = g.index;
  const { ranked, rows } = results(d)[i];
  const row = ranked[g.shown.length];
  check(row, "공개할 답이 남아 있지 않습니다.");
  const matches = new Set(
    [
      row.name,
      ...rows.filter((v) => v.name === row.name).map((r) => r.value),
    ].map(normalize),
  );
  const winners = [];
  s.teams.forEach((_, t) => {
    const picks = currentSheet(s, t)?.answers[i % 4] || [];
    if (picks.some((p) => matches.has(normalize(p)))) winners.push(t);
  });
  let points = s.scale[g.round - 1].points[row.rank - 1] || 0;
  if (s.mode === "votes") {
    points = row.n * s.weights[i];
    if (winners.length > 1) {
      check(winners.includes(b.winner), "해당 답을 먼저 맞힌 팀을 지정하세요.");
      winners.splice(0, winners.length, b.winner);
    }
  }
  remember(s);
  for (const winner of winners) g.scores[winner] += points;
  g.shown.push({
    ...row,
    winners,
    points,
    ballots: Object.keys(d.ballots).length,
  });
}
const exampleChoices = ["가상 응답 A", "가상 응답 B", "가상 응답 C"];

function manage(d, b, roster, practice) {
  const s = d.setup,
    g = s.game;
  check(b.rev === s.rev, "다른 창에서 변경했습니다. 새로고침하세요.", 409);
  const at = (...stages) =>
    check(stages.includes(s.stage), "현재 단계에서는 실행할 수 없습니다.", 409);
  // A broadcast insert never advances the round or changes scoring history.
  if (["collect", "lock", "reveal", "next", "undo", "slide"].includes(b.action))
    s.cue = null;
  switch (b.action) {
    case "practiceSurvey": {
      check(practice, "예행연습에서만 사용할 수 있습니다.", 403);
      at("ready");
      for (let i = 0; i < 24; i++)
        d.ballots[randomUUID()] = s.questions.map((q, j) => {
          const choices = q.choices.length ? q.choices : exampleChoices;
          return choices[
            (j + [0, 0, 0, 0, 1, 1, 2, 3][i % 8] + Math.floor(i / 8) * 3) %
              choices.length
          ];
        });
      for (const [i, q] of s.questions.entries())
        if (!q.choices.length)
          s.review[i] = Object.fromEntries(
            exampleChoices.map((value) => [hash(value), value]),
          );
      s.stage = "review";
      s.cue = null;
      s.slide = null;
      break;
    }
    case "practiceTeams": {
      check(practice, "예행연습에서만 사용할 수 있습니다.", 403);
      at("collect");
      const sheets = (s.sheets[g.round] ??= {});
      for (let i = 0; i < s.teams.length; i++) {
        if (submitted(s, i)) continue;
        const answers = s.questions
          .slice(roundStart(s), roundStart(s) + 4)
          .map((q, j) => {
            const existing = sheets[i]?.answers[j];
            if (existing?.length) return existing;
            const choices = q.choices.length ? q.choices : exampleChoices;
            return Array.from(
              { length: Math.min(limit(s), choices.length) },
              (_, k) => choices[(i + j + k) % choices.length],
            );
          });
        sheets[i] = {
          answers,
          version: (sheets[i]?.version ?? 0) + 1,
          nonce: randomUUID(),
        };
      }
      break;
    }
    case "cue":
      check([null, "title", "standings", "round"].includes(b.kind));
      s.slide = null;
      s.cue = b.kind ? { kind: b.kind, id: randomUUID() } : null;
      break;
    case "teams":
      at("ready", "survey", "review", "break");
      configure(s, b, roster);
      break;
    case "rules":
      configureRules(s, b);
      break;
    case "questions":
      at("ready");
      check(Array.isArray(b.questions) && b.questions.length === 12);
      s.questions = b.questions.map((q, i) => {
        check(
          Array.isArray(q.choices) &&
            q.choices.length <= 10 &&
            q.choices.length !== 1,
          "보기는 두 개 이상 또는 빈칸으로 두세요.",
        );
        const choices = q.choices.map((c) => word(c));
        check(
          new Set(choices.map(normalize)).size === choices.length,
          "중복 보기가 있습니다.",
        );
        return {
          prompt: word(q.prompt, 100),
          choices,
          round: s.questions[i].round,
        };
      });
      s.edition = randomUUID();
      break;
    case "defaultQuestions":
      at("ready");
      check(b.confirm === true, "기본 문항 복원을 확인하세요.");
      s.questions = clone(questions);
      s.edition = randomUUID();
      break;
    case "open":
      at("ready", "review");
      s.stage = "survey";
      break;
    case "close":
      at("survey");
      s.stage = "review";
      break;
    case "review": {
      at("review");
      const i = integer(b.index, 0, 11);
      check(!s.questions[i].choices.length);
      const rows = results(d)[i].rows;
      check(
        Array.isArray(b.names) && b.names.length === rows.length,
        "응답이 바뀌었습니다. 새로고침하세요.",
        409,
      );
      const aliases = {};
      for (const { value } of rows) {
        const entry = b.names.find((n) => n.value === value);
        check(entry);
        aliases[hash(value)] = entry.name ? word(entry.name) : "";
      }
      s.review[i] = aliases;
      break;
    }
    case "slide":
      s.slide = b.slide === null ? null : integer(b.slide, 0, 3);
      break;
    case "collect":
      at("review", "break");
      check(Object.keys(d.ballots).length, "조사 응답이 필요합니다.");
      check(
        practice || s.teams.every((t) => roster.some((p) => p.uid === t.uid)),
        "현재 8반 계정으로 여섯 팀의 대표를 지정하세요.",
      );
      if (s.stage === "break") g.round++;
      g.index = roundStart(s);
      g.collectIndex = g.index;
      g.shown = [];
      s.history = [];
      s.slide = null;
      s.stage = "collect";
      break;
    case "collectQuestion":
      at("collect");
      g.collectIndex = roundStart(s) + integer(b.position, 0, 3);
      break;
    case "teamPicks":
      at("collect", "reveal");
      check(
        s.stage === "collect" || !g.shown.length,
        "공개한 정답을 실행 취소한 뒤 팀 답안을 수정하세요.",
        409,
      );
      recordTeamPicks(
        s,
        b,
        s.stage === "collect" ? (g.collectIndex ?? roundStart(s)) : g.index,
      );
      break;
    case "lock":
      at("collect");
      check(
        b.force === true || s.teams.every((_, i) => submitted(s, i)),
        "미제출 팀이 있습니다.",
        409,
      );
      s.slide = null;
      s.stage = "reveal";
      break;
    case "reveal":
      at("reveal");
      reveal(d, b);
      s.slide = null;
      break;
    case "next":
      at("reveal");
      check(
        b.skip === true || g.shown.length === results(d)[g.index].ranked.length,
        "미공개 답이 있습니다.",
        409,
      );
      remember(s);
      s.slide = null;
      if (g.index % 4 === 3) s.stage = g.round === 3 ? "final" : "break";
      else {
        g.index++;
        g.shown = [];
      }
      break;
    case "score":
      at("reveal", "break", "final");
      remember(s);
      g.scores[integer(b.team, 0, 5)] = integer(b.score, -999, 9999);
      break;
    case "undo": {
      const prev = s.history.pop();
      check(prev, "되돌릴 동작이 없습니다.");
      s.game = prev.game;
      s.stage = prev.stage;
      s.slide = null;
      break;
    }
    default:
      check(false);
  }
  s.rev++;
}
export function operate(
  d,
  actor,
  b,
  roster = [],
  { practice = false, reminders = false } = {},
) {
  const s = d.setup;
  if (b.action === "board") return board(s);
  check(
    actor?.uid &&
      actor.classKey === "1-8" &&
      actor.status === "ACTIVE" &&
      !actor.mustChangePin,
    "활성화된 1학년 8반 계정이 필요합니다.",
    403,
  );
  if (b.action === "survey") return surveyView(d, actor);
  if (b.action === "submit") return submitSurvey(d, actor, b, false);
  if (b.action === "team") return teamView(s, actor);
  if (b.action === "answer") return submitTeam(s, actor, b);
  check(actor.operator, "운영자만 사용할 수 있습니다.", 403);
  if (b.action === "remindSurvey") {
    check(
      reminders && !practice,
      "이 모드에서는 알림을 보낼 수 없습니다.",
      403,
    );
    check(
      s.stage === "survey" && b.edition === s.edition,
      "접수 상태가 바뀌었습니다. 새로고침하세요.",
      409,
    );
    check(b.confirm === true);
    const targets = missingParticipants(d, roster)
      .filter((person) => !b.uid || person.uid === b.uid)
      .map((person) => ({ person, key: identity(s, person) }));
    return { targets };
  }
  if (b.action === "resetSurvey") {
    check(s.rev === b.rev, "새로고침 후 다시 시도하세요.", 409);
    check(b.confirm === "초기화", "확인란에 초기화라고 입력하세요.");
    const fresh = initial();
    const { edition, stage, slide, review, sheets, game, history } =
      fresh.setup;
    Object.assign(s, {
      edition,
      stage,
      slide,
      cue: null,
      review,
      sheets,
      game,
      history,
    });
    s.rev++;
    d.ballots = fresh.ballots;
    d.receipts = fresh.receipts;
    delete d.checkpoint;
  } else if (b.action === "checkpoint") {
    check(s.rev === b.rev, "새로고침 후 다시 시도하세요.", 409);
    d.checkpoint = {
      setup: clone(s),
      count: Object.keys(d.ballots).length,
      when: new Date().toISOString(),
    };
    s.rev++;
  } else if (b.action === "restore") {
    const copy = d.checkpoint;
    check(
      copy && s.rev === b.rev && copy.setup.edition === s.edition,
      "복구할 수 있는 백업이 없습니다.",
      409,
    );
    check(
      copy.count === Object.keys(d.ballots).length &&
        JSON.stringify(copy.setup.sheets) === JSON.stringify(s.sheets),
      "백업 이후 제출된 답안이 있습니다. 기존 답안을 유지합니다.",
      409,
    );
    check(b.confirm === true);
    const rev = s.rev + 1;
    Object.assign(s, clone(copy.setup), { rev });
  } else if (b.action === "paper") {
    const target = roster.find((v) => v.uid === b.uid && !v.mustChangePin);
    check(target, "8반 계정을 선택하세요.");
    submitSurvey(d, target, b, true);
  } else if (b.action !== "admin")
    manage(
      d,
      b,
      roster.filter((v) => !v.mustChangePin),
      practice,
    );
  const { history, review, ...safe } = s;
  return {
    ...safe,
    checkpoint: d.checkpoint?.when ?? null,
    undo: history.length,
    used: Object.keys(d.ballots).length,
    rows: results(d),
    roster: roster
      .filter((v) => !v.mustChangePin)
      .map(({ uid, number }) => ({ uid, number })),
    missing: practice
      ? []
      : missingParticipants(d, roster).map(
          ({ uid, number, name, mustChangePin }) => ({
            uid,
            number,
            name,
            needsPin: mustChangePin === true,
          }),
        ),
  };
}
export const readActions = new Set(["board", "survey", "team", "admin"]);
