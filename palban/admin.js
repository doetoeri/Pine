import {
  $,
  root,
  api,
  connect,
  attempt,
  title,
  answerField,
  esc,
  notify,
  nonce,
  path,
  practice,
} from "./common.js?v=host-answers";
import { ruleCard } from "./rules.js?v=host-answers";
let state,
  busy = false;
const stages = {
  ready: "조사 준비",
  survey: "조사 접수 중",
  review: "결과 검수",
  collect: "팀 답안 접수 중",
  reveal: "정답 공개",
  break: "라운드 종료",
  final: "최종 결과",
};
const button = (action, label, primary = false, attrs = "") =>
  `<button type="button" data-do="${action}" class="${primary ? "primary" : ""}" ${attrs}>${label}</button>`;
const field = (name, value, min, max) =>
  `<input name="${name}" type="number" required min="${min}" max="${max}" value="${value}">`;
const options = (list, selected) =>
  list
    .map(
      ({ uid, number }) =>
        `<option value="${esc(uid)}" ${uid === selected ? "selected" : ""}>${number}번</option>`,
    )
    .join("");
const detail = (heading, body, open = false, panel = "") =>
  `<details data-panel="${panel}" ${open ? "open" : ""}><summary>${heading}</summary>${body}</details>`;
function setup(s) {
  let html = "";
  if (["ready", "survey", "review", "break"].includes(s.stage)) {
    html += detail(
      "팀 이름 설정",
      `<form id="teams">${s.teams.map((t, i) => `<label>${i + 1}팀<input maxlength="10" name="t${i}" value="${esc(t.name)}" required></label>`).join("")}<button>팀 이름 저장</button></form>`,
    );
  }
  if (s.stage === "ready")
    html += detail(
      "조사 문항 편집",
      `<form id="questions"><p>보기는 한 줄에 하나씩 적으세요. 빈칸으로 두면 주관식입니다.</p>${s.questions.map((q, i) => `<label>${i + 1}번<input name="q${i}" required maxlength="100" value="${esc(q.prompt)}"></label><textarea aria-label="${i + 1}번 보기" rows="3" name="c${i}">${esc(q.choices.join("\n"))}</textarea>`).join("")}<button>문항 저장</button></form>`,
    );
  if (["ready", "survey", "review"].includes(s.stage)) {
    html += detail(
      "배점 설정",
      `<form id="rules">
     <label>방식<select name="mode"><option value="rank">순위별 점수 합산</option><option value="votes" ${s.mode === "votes" ? "selected" : ""}>먼저 맞힌 팀에 득표수 × 배율</option></select></label>
     <label>공동순위<select name="tie"><option value="competition">1 · 1 · 3위</option><option value="dense" ${s.tie === "dense" ? "selected" : ""}>1 · 1 · 2위</option></select></label>
     <p>라운드별 답 개수와 1 · 2 · 3위 점수</p>
     ${s.scale.map((r, i) => `<div class="scale"><b>${i + 1}R</b>${field("l" + i, r.limit, 1, 3)}${r.points.map((p, j) => field("p" + i + j, p, 0, 100)).join("")}</div>`).join("")}
     ${detail("득표수 방식의 문항별 배율", s.weights.map((v, i) => `<label>${i + 1}번${field("w" + i, v, 1, 5)}</label>`).join(""))}<button>배점 저장</button></form>`,
    );
  }
  if (["survey", "review"].includes(s.stage))
    html += detail(
      "종이 응답 등록",
      `<form id="paper"><label>제출자 출석번호<select name="uid" required><option value="">선택</option>${options(s.roster)}</select></label>${s.questions.map((q, i) => `<label>${i + 1}. ${esc(q.prompt)}${answerField(q, "q" + i)}</label>`).join("")}<button>종이 응답 등록</button></form>`,
    );
  return html;
}
function review(s) {
  const forms = s.rows
    .map(({ rows }, i) =>
      s.questions[i].choices.length || !rows.length
        ? ""
        : `<form data-index="${i}" class="review-form"><h3>${i + 1}. ${esc(s.questions[i].prompt)}</h3>
 ${rows.map((r, j) => `<label>${esc(r.value)} · ${r.n}표<input name="v${j}" maxlength="40" placeholder="비공개" value="${esc(r.name)}"></label>`).join("")}
 <button>${i + 1}번 검수 저장</button></form>`,
    )
    .join("");
  return forms
    ? detail(
        "주관식 검수",
        `<p>공개할 답만 입력하세요. 같은 표현으로 저장하면 합산하고, 빈칸은 제외합니다.</p>${forms}`,
        true,
      )
    : "";
}
const teamSheet = (s, team) => s.sheets[s.game.round]?.[team];
const teamSubmitted = (s, team) =>
  !!teamSheet(s, team)?.answers[s.game.index % 4]?.length;
function picksPerTeam(s) {
  const limit = s.mode === "votes" ? 1 : s.scale[s.game.round - 1].limit;
  return Math.min(limit, s.questions[s.game.index].choices.length || limit);
}
function teamEntry(s, index) {
  const question = s.questions[index];
  const locked = s.stage === "reveal" && s.game.shown.length > 0;
  if (locked) {
    return detail(
      "팀별 제출 답안",
      "<p>정답 공개를 실행 취소하면 이 문항의 팀 답안을 정정할 수 있습니다.</p>" +
        s.teams
          .map(
            (t, i) =>
              `<p>${esc(t.name)} · ${esc(teamSheet(s, i)?.answers[index % 4]?.join(", ") || "미제출")}</p>`,
          )
          .join(""),
    );
  }
  const collecting = s.stage === "collect";
  const form = `<form id="teamPicks">
    <p>${collecting ? "각 팀에 답을 받고 이 문제만 마감하세요. 답을 내지 않은 팀은 비워 두세요." : "답을 모두 비우면 해당 팀의 이 문항 답안을 지웁니다."}</p>
    <p>팀 이름과 답안이 마감 뒤 전자칠판에 표시됩니다. 학생 이름이나 개인정보는 입력하지 마세요.</p>
    <div class="team-answer-grid">${s.teams
      .map((team, i) => {
        const picks = teamSheet(s, i)?.answers[index % 4] || [];
        return `<fieldset class="team-entry"><legend>${esc(team.name)}</legend><div class="row">${Array.from(
          { length: picksPerTeam(s) },
          (_, j) =>
            `<label><span>답 ${j + 1}</span>${answerField(question, `pick-${i}-${j}`, picks[j], "답 입력", false)}</label>`,
        ).join("")}</div></fieldset>`;
      })
      .join("")}</div>
    <button class="primary">${collecting ? "이 문제 답안 확정 · 마감" : "팀 답안 정정 저장"}</button>
  </form>`;
  return collecting ? form : detail("팀별 답안 정정", form);
}

function progress(s) {
  const { stage, game: g, teams } = s;
  const count = teams.filter((_, i) => teamSubmitted(s, i)).length;
  const status = `<div class="line"><b>${stages[stage]}</b><span id="surveyCount">조사 ${s.used} / 33명</span></div>`;
  if (stage === "ready")
    return (
      status +
      button("editQuestions", "조사 문항 설정", true) +
      button("open", "학급조사 열기") +
      (practice ? button("practiceSurvey", "가상 응답 24건으로 시작") : "")
    );
  if (stage === "survey")
    return (
      status +
      `<progress max="33" value="${s.used}"></progress>` +
      button("close", "조사 마감", true) +
      (practice || globalThis.PALBAN_DEMO
        ? ""
        : '<a href="/palban/qr.png" download="학급조사.png">조사 QR 저장</a>')
    );
  if (stage === "review")
    return (
      status +
      button("collect", "1라운드 열기", true) +
      button("open", "조사 재개")
    );
  const scores = `<div class="mini">${teams.map((t, i) => `<button data-do="score" data-i="${i}" ${stage === "collect" ? "disabled" : ""}>${esc(t.name)} <b>${g.scores[i]}점</b></button>`).join("")}</div>`;
  let main = "";
  if (stage === "collect") {
    main = `<h2 class="question-heading" tabindex="-1">${g.index + 1}. ${esc(s.questions[g.index].prompt)}</h2>`;
    if (practice && count < 6)
      main += button("practiceTeams", "이 문제 가상 답안 채우기");
    main += teamEntry(s, g.index);
  } else if (stage === "reveal") {
    const rows = s.rows[g.index].ranked,
      next = rows[g.shown.length];
    const label =
      g.index === 11
        ? "최종 순위 발표"
        : g.index % 4 === 3
          ? "라운드 종료"
          : "다음 문제";
    main = `<h2 class="question-heading" tabindex="-1">${g.index + 1}. ${esc(s.questions[g.index].prompt)}</h2>
     ${next ? button("reveal", `${next.rank}위　${esc(next.name)} · ${next.n}표 공개`, true) : "<p>남은 공개 답이 없습니다.</p>"}
     ${button("next", label, !next)}
     ${teamEntry(s, g.index)}`;
  } else if (stage === "break")
    main = button("collect", `${g.round + 1}라운드 열기`, true);
  return (
    status +
    main +
    (g.round >= 3 && stage !== "final"
      ? "<small>팀별 점수는 최종 발표 전까지 진행석에서만 표시됩니다.</small>"
      : "") +
    scores +
    (stage === "collect"
      ? s.undo
        ? button("undo", "실행 취소")
        : ""
      : `<small>팀을 누르면 점수를 수정합니다.</small>${button("undo", "실행 취소", false, s.undo ? "" : "disabled")}`)
  );
}
function slides(s) {
  const n = s.slide;
  const control = (i, label) =>
    button("slide", label, false, `data-slide="${i}"`);
  const inserts = {
    title: "타이틀",
    round: `${s.game.round}라운드`,
    standings: "순위 공개",
  };
  const insert = (kind, label) =>
    button("cue", label, false, `data-kind="${kind}"`);
  const hideStandings = s.game.round >= 3 && s.stage !== "final";
  if (s.cue) {
    const kind =
      hideStandings && s.cue.kind === "standings" ? "round" : s.cue.kind;
    return `<div class="onair"><span>전자칠판 송출 중</span><b>${inserts[kind]}</b></div><div class="row">${insert(kind, "다시 재생")}${insert("off", "진행 화면 복귀")}</div>`;
  }
  if (n === null)
    return `<div class="production">${control(0, "게임 규칙 설명")}${Object.entries(
      inserts,
    )
      .filter(([id]) => id !== "standings" || !hideStandings)
      .map(([id, label]) => insert(id, label))
      .join("")}</div>`;
  const rules = {
    slide: n,
    scale: s.scale,
    mode: s.mode,
    tie: s.tie,
    teams: 6,
    rounds: [4, 4, 4],
    multipliers: [...new Set(s.weights)],
  };
  return `<div class="monitor">${ruleCard(rules)}</div><div class="row">${n ? control(n - 1, "이전") : ""}${n < 3 ? control(n + 1, "다음") : ""}${control("off", "설명 종료")}</div>`;
}
function surveyMonitor(s, open) {
  const missing = s.missing || [];
  const canRemind = s.stage === "survey" && s.reminders === true;
  const participants =
    s.stage === "ready" || practice
      ? ""
      : detail(
          `미제출 학생 ${missing.length}명`,
          missing.length
            ? `<p>활성화된 8반 PinCon 계정 기준입니다.${canRemind ? " 같은 조사에서는 계정당 한 번 알릴 수 있습니다." : ""}</p>
       ${canRemind ? button("remindSurvey", "미제출 학생 전체에 알림") : ""}
       <ul class="missing-list">${missing.map((person) => `<li class="line"><span>${esc(person.number)}번 ${esc(person.name)}${person.needsPin ? " · PIN 변경 필요" : ""}</span>${canRemind ? button("remindSurvey", "알림", false, `data-uid="${esc(person.uid)}" aria-label="${esc(person.number)}번 ${esc(person.name)}에게 알림"`) : ""}</li>`).join("")}</ul>`
            : "<p>미제출로 표시된 학생이 없습니다.</p>",
          open.missing,
          "missing",
        );
  const collecting = s.stage === "survey";
  const aggregate = detail(
    collecting ? "문항별 실시간 집계" : "문항별 조사 결과",
    (collecting
      ? "<p>주관식은 검수 전 응답별 건수를 표시합니다.</p>"
      : button("csv", "CSV 저장")) +
      s.rows
        .map((r, i) => {
          const q = s.questions[i];
          const entries =
            collecting && q.choices.length
              ? q.choices
                  .map((name) => ({
                    name,
                    n: r.rows.find((row) => row.value === name)?.n || 0,
                  }))
                  .sort((a, b) => b.n - a.n)
              : collecting
                ? r.rows
                    .map((row) => ({ name: row.value, n: row.n }))
                    .sort((a, b) => b.n - a.n)
                : r.ranked;
          return `<section class="question-tally"><h3>${i + 1}. ${esc(q.prompt)}</h3>${
            entries.length
              ? `<ul>${entries.map((entry) => `<li><span>${esc(entry.name)}</span><b>${entry.n}표</b></li>`).join("")}</ul>`
              : "<p>집계된 응답이 없습니다.</p>"
          }</section>`;
        })
        .join(""),
    open.aggregate,
    "aggregate",
  );
  return participants + aggregate;
}
function openMonitor() {
  return Object.fromEntries(
    [...root.querySelectorAll("#surveyMonitor details[open]")].map((panel) => [
      panel.dataset.panel,
      true,
    ]),
  );
}
function draw(s) {
  const open = openMonitor();
  state = s;
  root.innerHTML = `<div class="line"><h1>진행석</h1><a href="${path("board")}" target="_blank" rel="noopener">전자칠판 ↗</a></div>
 <p class="line">${practice ? '<strong>예행연습 · 별도 기록</strong><a href="/palban/admin/">조사 진행석으로</a>' : '<a href="/palban/admin/?practice=1">예행연습 열기 ↗</a>'}</p>
 <section class="paper console">${slides(s)}${s.slide === null && !s.cue ? progress(s) : ""}${button("admin", "새로고침")}</section>
 <section id="surveyMonitor">${surveyMonitor(s, open)}</section>
 ${s.stage === "review" ? review(s) : ""}${setup(s)}
 ${detail("초기화", `<p>응답, 제출 기록, 점수와 진행 백업을 삭제하고 조사 준비 상태로 돌아갑니다. 저장된 문항, 팀 이름, 배점은 유지됩니다.</p>${button("resetSurvey", "조사 기록 초기화")}${s.stage === "ready" ? `<p>저장된 질문과 보기를 처음 제공된 후보 문항으로 바꿉니다.</p>${button("defaultQuestions", "기본 후보 문항으로 되돌리기")}` : ""}`)}
 ${detail("진행 상태 백업", `<p>현재 설정과 진행 상태를 서버에 한 번 저장합니다. 백업 뒤 새 답안이 들어오면 복구가 제한됩니다.</p>${button("checkpoint", "현재 상태 저장")}${s.checkpoint ? `<p>${esc(new Date(s.checkpoint).toLocaleString("ko-KR"))}</p>${button("restore", "저장 시점으로 복구")}` : ""}`)}
 `;
}
function csv() {
  const quote = (v) =>
    '"' +
    String(v)
      .replace(/^(\s*[=+@-])/, "'$1")
      .replaceAll('"', '""') +
    '"';
  const rows = [
    ["문항", "응답", "득표", "순위"],
    ...state.rows.flatMap((r, i) =>
      r.ranked.map((v) => [state.questions[i].prompt, v.name, v.n, v.rank]),
    ),
  ];
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob(
      ["\uFEFF" + rows.map((r) => r.map(quote).join(",")).join("\r\n")],
      { type: "text/csv" },
    ),
  );
  a.download = "팔반-집계.csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function send(el, action, params = {}) {
  if (busy) return;
  return attempt(el, async () => {
    busy = true;
    try {
      const result = await api(action, { rev: state.rev, ...params });
      if (action === "remindSurvey") {
        notify(
          result.sent
            ? `미제출 학생 ${result.sent}명에게 PinCon 알림을 보냈습니다.`
            : result.alreadySent
              ? "이미 알림을 보낸 계정입니다."
              : "현재 미제출인 대상이 없습니다.",
        );
        return;
      }
      const entryOpen = $("#teamPicks")?.closest("details")?.open;
      draw(result);
      if (
        entryOpen &&
        action === "teamPicks" &&
        $("#teamPicks")?.closest("details")
      )
        $("#teamPicks").closest("details").open = true;
      if (["collect", "lock", "next", "undo"].includes(action))
        $(".question-heading")?.focus();
      if (["resetSurvey", "defaultQuestions", "questions"].includes(action))
        $("#questions").closest("details").open = true;
      notify(
        action === "resetSurvey"
          ? "기록을 초기화했습니다. 문항을 설정할 수 있습니다."
          : action === "admin"
            ? "새로고침 완료"
            : "저장했습니다.",
      );
    } finally {
      busy = false;
    }
  });
}
root.onclick = (e) => {
  const el = e.target.closest("[data-do]");
  if (!el) return;
  const a = el.dataset.do,
    s = state,
    g = s.game,
    p = {};
  if (a === "csv") return csv();
  if (
    $("#teamPicks[data-dirty]") &&
    !confirm("아직 저장하지 않은 팀 답안이 있습니다. 변경을 버리고 진행할까요?")
  )
    return;
  if (a === "remindSurvey") {
    const target = s.missing.find((person) => person.uid === el.dataset.uid);
    if (el.dataset.uid && !target)
      return notify("미제출 목록을 새로고침하세요.");
    const label = target
      ? `${target.number}번 ${target.name || ""} 학생`
      : "현재 미제출 학생 전체";
    if (!confirm(`${label}에게 학급조사 참여 알림을 보낼까요?`)) return;
    return send(el, a, { uid: target?.uid, edition: s.edition, confirm: true });
  }
  if (a === "editQuestions") {
    const editor = $("#questions");
    editor.closest("details").open = true;
    editor.elements.q0.focus();
    return;
  }
  if (a === "resetSurvey") {
    const confirmation = prompt(
      "이 조사의 응답과 퀴즈 진행 기록을 모두 삭제합니다. 삭제하려면 ‘초기화’를 입력하세요.",
    );
    if (confirmation === null) return;
    p.confirm = confirmation.trim();
    if (p.confirm !== "초기화")
      return notify("초기화라고 입력해야 삭제됩니다.");
  }
  if (a === "defaultQuestions") {
    if (!confirm("저장한 문항과 보기를 처음 제공된 후보 문항으로 바꿀까요?"))
      return;
    p.confirm = true;
  }
  if (a === "restore") {
    if (!confirm("현재 진행 상황을 저장 시점으로 되돌릴까요?")) return;
    p.confirm = true;
  }
  if (
    a === "checkpoint" &&
    s.checkpoint &&
    !confirm("기존 백업을 현재 상태로 바꿀까요?")
  )
    return;
  if (a === "cue") p.kind = el.dataset.kind === "off" ? null : el.dataset.kind;
  if (a === "slide")
    p.slide = el.dataset.slide === "off" ? null : +el.dataset.slide;
  if (
    ["close", "open", "collect"].includes(a) &&
    !confirm(el.textContent + "을 진행할까요?")
  )
    return;
  if (a === "reveal" && s.mode === "votes") {
    const id = prompt(
      "가장 먼저 맞힌 팀의 순서를 입력하세요.\n" +
        s.teams.map((t, i) => `${i + 1}. ${t.name}`).join("\n") +
        "\n없으면 0",
    );
    if (id === null) return;
    p.winner = Number(id) - 1;
  }
  if (a === "next" && s.rows[g.index].ranked.length > g.shown.length) {
    if (!confirm("남은 정답의 득점을 건너뛸까요?")) return;
    p.skip = true;
  }
  if (a === "score") {
    p.team = +el.dataset.i;
    const n = prompt("수정할 총점", g.scores[p.team]);
    if (!n?.trim()) return;
    p.score = Number(n);
  }
  send(el, a, p);
};
root.addEventListener("input", (e) => {
  const form = e.target.closest("#teamPicks");
  if (form) form.dataset.dirty = "";
});
root.onsubmit = (e) => {
  e.preventDefault();
  const form = e.target,
    s = state,
    f = new FormData(form),
    val = (k) => f.get(k),
    p = {};
  let action = form.id;
  if (action === "teamPicks") {
    p.index = s.game.index;
    p.edits = [];
    let unanswered = 0;
    const count = picksPerTeam(s);
    for (const [team, info] of s.teams.entries()) {
      const saved = teamSheet(s, team);
      const previous = saved?.answers[p.index % 4] || [];
      const picks = Array.from({ length: count }, (_, j) =>
        val(`pick-${team}-${j}`).trim(),
      ).filter(Boolean);
      if (picks.length && picks.length !== count)
        return notify(
          `${info.name} 답안을 ${count}개 입력하거나 모두 비워 주세요.`,
        );
      if (!picks.length) unanswered++;
      if (JSON.stringify(previous) !== JSON.stringify(picks))
        p.edits.push({ team, version: saved?.version ?? 0, picks });
    }
    if (s.stage === "collect") {
      action = "lock";
      if (
        unanswered &&
        !confirm(`답안이 없는 ${unanswered}팀을 빼고 이 문제를 마감할까요?`)
      )
        return;
      p.force = unanswered > 0;
    } else if (!p.edits.length) return notify("변경된 팀 답안이 없습니다.");
  }
  if (action === "teams")
    p.teams = s.teams.map((_, i) => ({ name: val("t" + i) }));
  if (action === "questions")
    p.questions = s.questions.map((_, i) => ({
      prompt: val("q" + i),
      choices: val("c" + i)
        .split("\n")
        .map((v) => v.trim())
        .filter(Boolean),
    }));
  if (action === "rules") {
    p.mode = val("mode");
    p.tie = val("tie");
    p.weights = s.weights.map((_, i) => +val("w" + i));
    p.scale = s.scale.map((r, i) => ({
      limit: +val("l" + i),
      points: r.points.map((_, j) => +val("p" + i + j)),
    }));
  }
  if (action === "paper") {
    p.edition = s.edition;
    p.uid = val("uid");
    p.nonce = form.dataset.nonce ??= nonce();
    p.answers = s.questions.map((_, i) => val("q" + i));
  }
  if (form.classList.contains("review-form")) {
    action = "review";
    p.index = +form.dataset.index;
    p.names = s.rows[p.index].rows.map((r, j) => ({
      value: r.value,
      name: val("v" + j).trim(),
    }));
  }
  send(form.querySelector("button"), action, p);
};
root.innerHTML = title("운영자 전용", "진행석");
connect(async () => {
  draw(await api("admin"));
  setInterval(async () => {
    if (document.hidden || busy || !["survey", "collect"].includes(state.stage))
      return;
    const prev = state;
    try {
      const next = await api("admin");
      if (
        prev === state &&
        !busy &&
        (next.rev !== prev.rev ||
          next.used !== prev.used ||
          JSON.stringify(next.missing) !== JSON.stringify(prev.missing) ||
          JSON.stringify(next.sheets) !== JSON.stringify(prev.sheets))
      ) {
        if (!$("details[open][data-panel='']") && !$("#teamPicks[data-dirty]"))
          draw(next);
        else if (next.rev === prev.rev && next.stage === "survey") {
          state = next;
          const count = $("#surveyCount");
          if (count) count.textContent = `조사 ${next.used} / 33명`;
          const bar = $(".console progress");
          if (bar) bar.value = next.used;
          $("#surveyMonitor").innerHTML = surveyMonitor(next, openMonitor());
        }
      }
    } catch {
      notify("접수 현황 갱신 대기 중");
    }
  }, 4500);
});
