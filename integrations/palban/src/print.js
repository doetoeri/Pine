import { $, esc, pad } from "./main";
export async function printKit(s, what, cards, mode) {
  const out = $("#print"),
    label = mode === "live" ? "본행사" : "리허설",
    edition = s.edition.slice(0, 6);
  const heading = (title) =>
    `<div class="folio">팔반주체학생회의　/　${label}　·　판본 ${edition}</div><h2>${title}</h2>`;
  if (what === "poster") {
    out.innerHTML = `<article class="poster"><h1>학급 조사 방법 안내</h1><h2>(8반 퀴즈쇼 사전조사)</h2><div class="qrbox"><img src="/qr.png" alt="학급조사 QR"><div><strong>온라인 학급조사</strong><p>휴대전화 카메라로<br>QR 코드를 인식하고<br>PinCon에 접속하시오.</p><hr>조사 대상 │ 1학년 8반<br>조사 방식 │ 온라인 설문</div></div><h3>조사 참여 절차</h3><div class="how"><b>01</b> <strong>접속</strong>QR 코드를 통해 조사 페이지에 접속</div><div class="how"><b>02</b> <strong>응답</strong>각 문항에 자신의 생각대로 답변</div><div class="how"><b>03</b> <strong>제출</strong>답변을 확인한 뒤 제출하여 참여 완료</div><p>조사 결과는 8반 퀴즈쇼에서 공개됩니다.</p><h2>팔반주체학생회의</h2>${label === "리허설" ? '<b class="demo">리허설 전용</b>' : ""}</article>`;
    await out.querySelector("img").decode();
  } else if (what === "cards") {
    out.innerHTML = "";
    for (let i = 0; i < cards.length; i += 8)
      out.innerHTML += `<article>${heading("일회용 참여증")}<div class="tickets">${cards
        .slice(i, i + 8)
        .map(
          (c) =>
            `<div>학급조사　/　${label}　·　1인 1회<h3>${esc(c.match(/.{4}/g).join(" "))}</h3>온라인 또는 종이 한 방식만 선택<br>이름 대조표는 만들지 않습니다.</div>`,
        )
        .join("")}</div></article>`;
  } else {
    out.innerHTML = `<article>${heading("학급조사표")}참여번호 __________________　 이름·학번·연락처는 적지 않습니다.<p>온라인으로 이미 제출했다면 이 종이는 내지 마세요. 객관식은 한 곳에만 표시하세요.</p>
 ${s.questions.map((q, i) => `<div class="printedQ"><b>${pad(i + 1)}. ${esc(q.prompt)}</b><br>${q.choices.length ? q.choices.map((v, k) => `${k + 1}. ${esc(v)}`).join("　　 ") : "__________________________________________________________"}</div>`).join("")}</article>
 <article>${heading("조사본부 표지")}<div class="placard">학급조사본부<h3>01 접속　　02 응답　　03 제출</h3></div><div class="placard">조사표 수거함<h3>조사표는 접어서 넣어 주세요.</h3></div><h2>조사 마감 공고</h2>마감 일시 ____________________<p>개인 응답은 공개하지 않으며, 퀴즈쇼에는 검수한 집계만 사용합니다.</p><h2>최종 집계 공보</h2>조사 정원 ${s.target}　 유효 접수 ______　 집계 시각 ______　 중복 제외 ______</article>
 <article>${heading("팔반의 선택　/　정답은 우리 반에 있다!")}<div class="teamCards">${s.teams.map((v) => `<div>팔반의 선택<h2>${esc(v)}</h2>팀명 __________________</div>`).join("")}</div>
 <h3>학급회장 진행표</h3><p>마감 → 종이 응답 등록 → 검수 → 전자칠판 확인 → 문항별 공개 → 점수 확인</p>
 <table>${["구분", "1라운드", "2라운드", "3라운드", "합계"].map((x, i) => `<tr><th>${x}</th>${s.teams.map((v) => `<td>${i ? "" : esc(v)}</td>`).join("")}</tr>`).join("")}</table></article>`;
  }
  await document.fonts.ready;
  window.print();
}
