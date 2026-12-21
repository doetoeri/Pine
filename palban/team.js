import {
  $,
  root,
  esc,
  title,
  api,
  connect,
  attempt,
  read,
  store,
  nonce,
  answerField,
  notify,
} from "./common.js?v=team-picks";
let generation = 0;
root.innerHTML = title("팔반의 선택", "팀 대표석");
connect(async (uid) => {
  const gen = ++generation;
  root.innerHTML = title("팔반의 선택", "팀 대표석");
  let pending = false;
  const view = await api("team");
  if (gen !== generation) return;
  const key = `palban:team:${uid}:${view.edition}:${view.round}:${view.version}`;
  function render(s) {
    if (!s.open) {
      root.innerHTML = `<article class="paper">${title(s.team + " 대표석", s.stage === "final" ? "경연 종료" : s.stage === "reveal" || s.stage === "break" ? "제출 마감" : "라운드 대기 중", "진행자가 라운드를 열면 여기에 문제가 표시됩니다.")}<button id="reload">새로고침</button></article>`;
      $("#reload").onclick = () => location.reload();
      return;
    }
    const draft = read(key);
    const answers = draft?.answers || s.answers;
    const submitted = s.submitted ?? !!s.version;
    root.innerHTML = `<section class="paper team">${title(s.team + " 대표석 · " + s.round + "라운드", submitted ? "팀 답안 제출 완료" : "우리 팀의 선택", submitted ? "마감 전까지 답안을 수정할 수 있습니다." : s.limit === 1 ? "문제마다 답을 하나씩 골라 함께 제출하세요." : `문제마다 서로 다른 답 ${s.limit}개를 적어 주세요.`)}
   <p>마감 뒤 팀 이름과 답이 전자칠판에 표시됩니다. 학생 이름이나 개인정보는 입력하지 마세요.</p>
   <form>${s.questions.map((q, i) => `<fieldset><legend>${i + 1}. ${esc(q.prompt)}</legend>${Array.from({ length: s.limit }, (_, j) => answerField(q, `q${i}_${j}`, answers[i]?.[j], `${j + 1}번째 답`)).join("")}</fieldset>`).join("")}
   <button class="primary wide">${submitted ? "수정한 답안 제출" : "네 문제 함께 제출"}</button></form></section>`;
    const form = $("form");
    const collect = () =>
      s.questions.map((_, i) =>
        Array.from({ length: s.limit }, (_, j) =>
          form.elements[`q${i}_${j}`].value.trim(),
        ),
      );
    let id = draft?.nonce || nonce();
    form.oninput = () => {
      id = nonce();
      store(key, { answers: collect(), nonce: id });
    };
    form.onsubmit = (e) => {
      e.preventDefault();
      attempt(form.querySelector("button"), async () => {
        pending = true;
        try {
          const saved = await api("answer", {
            edition: s.edition,
            round: s.round,
            answers: collect(),
            nonce: id,
            version: s.version,
          });
          store(key, null);
          if (gen !== generation) return;
          ++generation;
          render(saved);
          scrollTo(0, 0);
          notify("팀 답안을 저장했습니다.");
          watch(saved, generation);
        } finally {
          pending = false;
        }
      });
    };
  }
  function watch(s, g) {
    setTimeout(async () => {
      if (g !== generation) return;
      try {
        if (!pending && !document.hidden) {
          const board = await api("board");
          if (g !== generation) return;
          if (
            !board.rules &&
            (board.stage !== s.stage || board.round !== s.round)
          )
            return connectTeam();
        }
      } catch {}
      watch(s, g);
    }, 3500);
  }
  function connectTeam() {
    location.reload();
  }
  render(view);
  watch(view, gen);
});
