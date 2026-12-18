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
} from "./common.js";
import { ruleCard } from "./rules.js";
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
const detail = (heading, body, open = false) =>
  `<details ${open ? "open" : ""}><summary>${heading}</summary>${body}</details>`;
function setup(s) {
  let html = "";
  if (["ready", "survey", "review", "break"].includes(s.stage)) {
    html += detail(
      "팀 대표 지정",
      `<form id="teams"><p>각 팀 대표를 8반 출석번호로 지정하세요. 라운드 사이에 교체할 수 있습니다.</p>
   ${s.teams.map((t, i) => `<div class="pair"><input aria-label="${i + 1}팀 이름" maxlength="10" name="t${i}" value="${esc(t.name)}" required><select aria-label="${i + 1}팀 대표" name="u${i}"><option value="">미지정</option>${options(s.roster, t.uid)}</select></div>`).join("")}<button>대표 저장</button></form>`,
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
function progress(s) {
  const { stage, game: g, teams } = s;
  const count = teams.filter((_, i) => s.sheets[g.round]?.[i]).length;
  const status = `<div class="line"><b>${stages[stage]}</b><span>조사 ${s.used} / 33명</span></div>`;
  if (stage === "ready")
    return (
      status +
      button("editQuestions", "조사 문항 설정", true) +
      button("open", "학급조사 열기")
    );
  if (stage === "survey")
    return (
      status +
      `<progress max="33" value="${s.used}"></progress>` +
      button("close", "조사 마감", true) +
      (globalThis.PALBAN_DEMO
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
    main = `<h2>${g.round}라운드 · ${count} / 6팀 제출</h2><div class="team-status">${teams.map((t, i) => `<span>${esc(t.name)}　${s.sheets[g.round]?.[i] ? "완료" : "대기"}</span>`).join("")}</div>${button("lock", "답안 마감 · 정답판 열기", true)}`;
  } else if (stage === "reveal") {
    const rows = s.rows[g.index].ranked,
      next = rows[g.shown.length];
    const label =
      g.index === 11
        ? "최종 순위 발표"
        : g.index % 4 === 3
          ? "라운드 종료"
          : "다음 문제";
    main = `<h2>${g.index + 1}. ${esc(s.questions[g.index].prompt)}</h2>
     ${next ? button("reveal", `${next.rank}위　${esc(next.name)} · ${next.n}표 공개`, true) : "<p>남은 공개 답이 없습니다.</p>"}
     ${button("next", label, !next)}
     ${detail("팀별 제출 답안", teams.map((t, i) => `<p>${esc(t.name)} · ${esc(s.sheets[g.round]?.[i]?.answers[g.index % 4]?.join(", ") || "미제출")}</p>`).join(""))}`;
  } else if (stage === "break")
    main = button("collect", `${g.round + 1}라운드 열기`, true);
  return (
    status +
    main +
    scores +
    (stage === "collect"
      ? ""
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
  if (s.cue)
    return `<div class="onair"><span>전자칠판 송출 중</span><b>${inserts[s.cue.kind]}</b></div><div class="row">${insert(s.cue.kind, "다시 재생")}${insert("off", "진행 화면 복귀")}</div>`;
  if (n === null)
    return `<div class="production">${control(0, "게임 규칙 설명")}${Object.entries(
      inserts,
    )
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
function draw(s) {
  state = s;
  root.innerHTML = `<div class="line"><h1>진행석</h1><a href="/palban/board/" target="_blank" rel="noopener">전자칠판 ↗</a></div>
 <section class="paper console">${slides(s)}${s.slide === null && !s.cue ? progress(s) : ""}${button("admin", "새로고침")}</section>
 ${s.stage === "review" ? review(s) : ""}${setup(s)}
 ${detail("초기화", `<p>응답, 제출 기록, 점수와 진행 백업을 삭제하고 조사 준비 상태로 돌아갑니다. 저장된 문항, 팀 대표, 배점은 유지됩니다.</p>${button("resetSurvey", "조사 기록 초기화")}${s.stage === "ready" ? `<p>저장된 질문과 보기를 처음 제공된 후보 문항으로 바꿉니다.</p>${button("defaultQuestions", "기본 후보 문항으로 되돌리기")}` : ""}`)}
 ${detail("진행 상태 백업", `<p>현재 설정과 진행 상태를 서버에 한 번 저장합니다. 백업 뒤 새 답안이 들어오면 복구가 제한됩니다.</p>${button("checkpoint", "현재 상태 저장")}${s.checkpoint ? `<p>${esc(new Date(s.checkpoint).toLocaleString("ko-KR"))}</p>${button("restore", "저장 시점으로 복구")}` : ""}`)}
 ${detail("조사 집계", button("csv", "CSV 저장") + s.rows.map((r, i) => `<h3>${i + 1}. ${esc(s.questions[i].prompt)}</h3>${r.ranked.map((v) => `<p>${v.rank}위　${esc(v.name)} · ${v.n}표</p>`).join("")}`).join(""))}`;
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
      draw(await api(action, { rev: state.rev, ...params }));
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
  if (a === "lock" && s.teams.some((_, i) => !s.sheets[g.round]?.[i])) {
    if (!confirm("미제출 팀이 있습니다. 그대로 마감할까요?")) return;
    p.force = true;
  }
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
root.onsubmit = (e) => {
  e.preventDefault();
  const form = e.target,
    s = state,
    f = new FormData(form),
    val = (k) => f.get(k),
    p = {};
  let action = form.id;
  if (action === "teams")
    p.teams = s.teams.map((_, i) => ({
      name: val("t" + i),
      uid: val("u" + i),
    }));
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
    if (
      document.hidden ||
      busy ||
      !["survey", "collect"].includes(state.stage) ||
      $("details[open]")
    )
      return;
    const prev = state;
    try {
      const next = await api("admin");
      if (
        prev === state &&
        !busy &&
        !$("details[open]") &&
        (next.rev !== prev.rev ||
          next.used !== prev.used ||
          JSON.stringify(next.sheets) !== JSON.stringify(prev.sheets))
      )
        draw(next);
    } catch {
      notify("접수 현황 갱신 대기 중");
    }
  }, 4500);
});
