import {
  $,
  root,
  api,
  connect,
  attempt,
  esc,
  title,
  read,
  store,
  nonce,
  pad,
  notify,
} from "./common.js";
root.innerHTML = `<section class="paper intro">${title("2026 송년특집 · 1학년 8반", "학급조사")}<p>접수 상태 확인 중…</p></section>`;
connect(async (uid) => {
  const s = await api("survey");
  const key = "palban:survey:" + uid + ":" + s.edition;
  const draft = read(key);
  function receipt() {
    store(key, null);
    root.innerHTML = `<section class="paper intro"><div class="stamp">접수</div>${title("고촌고등학교 1학년 8반", "접수 완료", "응답을 저장했습니다. 팔반의 선택에서 만나요!")}</section>`;
  }
  if (s.saved) return receipt();
  const qs = s.questions;
  if (!s.open) {
    root.innerHTML = `<section class="paper intro">${title("팔반의 선택", "학급조사", "현재 접수 시간이 아닙니다.")}<a href="">접수 상태 다시 확인</a></section>`;
    return;
  }
  const resume = draft?.expires > Date.now();
  const values = resume ? draft.values : qs.map(() => "");
  const id = resume ? draft.id : nonce();
  let step = resume ? draft.step : 0,
    editing = false;
  function save() {
    return store(key, { values, id, step, expires: Date.now() + 86400000 });
  }
  root.innerHTML = `<article class="paper intro"><div class="seal">팔반<br>본부</div>
  ${title("고촌고등학교 1학년 8반", "학급조사", "우리 반이 가장 많이 고른 답은 뭘까요?")}
  <div class="ticket"><span>총 <b>${qs.length}</b>문항</span><span>계정당 <b>1</b>회</span><span>약 <b>3</b>분</span></div>
  <p>답변은 학급 퀴즈쇼에 사용됩니다. 이름이나 친구를 알아볼 수 있는 내용은 적지 마세요.</p>
  <button class="primary wide" id="start">${resume ? "이어 쓰기" : "조사 시작"} →</button></article>`;
  $("#start").onclick = () => (step === qs.length ? review() : question(step));
  function question(i) {
    step = i;
    const q = qs[i],
      v = values[i];
    root.innerHTML = `<section class="paper question">
      <div class="line"><b>${esc(q.round)}</b><span>${pad(i + 1)} / ${pad(qs.length)}</span></div><progress value="${i + 1}" max="${qs.length}"></progress>
      <form><fieldset><legend>${esc(q.prompt)}</legend>${q.choices.length ? q.choices.map((c, j) => `<label class="choice"><input type="radio" name="reply" required value="${esc(c)}" ${v === c ? "checked" : ""}><span>${j + 1}</span>${esc(c)}</label>`).join("") : `<textarea name="reply" maxlength="40" rows="4" required placeholder="40자 이내로 적어 주세요.">${esc(v)}</textarea>`}</fieldset>
      <div class="row"><button type="button" id="prev">${editing ? "검토로" : i ? "이전" : "처음"}</button><button class="primary grow">${editing || i === qs.length - 1 ? "최종 검토" : "다음"} →</button></div><small id="saved"></small></form></section>`;
    const form = $("form");
    form.oninput = () => {
      values[i] = form.elements.reply.value;
      $("#saved").textContent = save()
        ? "이 기기에 임시 저장됨"
        : "임시 저장 불가 · 창을 유지하세요";
    };
    form.onsubmit = (e) => {
      e.preventDefault();
      values[i] = form.elements.reply.value.trim();
      if (!values[i]) return notify("답을 적어 주세요.");
      if (editing || i === qs.length - 1) review();
      else question(i + 1);
    };
    $("#prev").onclick = () =>
      editing ? review() : i ? question(i - 1) : location.reload();
    save();
    scrollTo(0, 0);
  }
  function review() {
    step = qs.length;
    save();
    root.innerHTML = `<section class="paper">${title("학급조사", "최종 검토", "답을 눌러 수정할 수 있습니다. 제출하면 답이 확정됩니다.")}
    ${qs.map((q, i) => `<button class="review" data-i="${i}"><small>${i + 1}. ${esc(q.prompt)}</small><strong>${esc(values[i])}</strong></button>`).join("")}
    <button id="submit" class="primary wide">봉인하고 제출하기</button></section>`;
    root.querySelectorAll("[data-i]").forEach(
      (b) =>
        (b.onclick = () => {
          editing = true;
          question(+b.dataset.i);
        }),
    );
    $("#submit").onclick = (e) =>
      attempt(e.currentTarget, async () => {
        const blank = values.findIndex((v) => !v.trim());
        if (blank !== -1) {
          editing = true;
          return question(blank);
        }
        const result = await api("submit", {
          edition: s.edition,
          answers: values,
          nonce: id,
        });
        if (result.saved) receipt();
      });
    scrollTo(0, 0);
  }
});
