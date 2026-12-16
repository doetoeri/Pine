import { $, root, api, scene, esc, pad, chime } from "./main";
export function board() {
  let seen = "",
    prior;
  root.innerHTML =
    '<div class="stage" aria-live="polite"></div><div class="link"></div>';
  async function sync() {
    try {
      const s = await api("/state");
      $(".link").textContent = "";
      if (seen !== JSON.stringify(s)) {
        if (
          prior &&
          ((s.revealed?.length || 0) > (prior.revealed?.length || 0) || s.final)
        )
          chime();
        seen = JSON.stringify(s);
        prior = s;
        const ranking = s.teams
          ?.map((t, i) => ({ t, n: s.scores[i] }))
          .sort((a, b) => b.n - a.n);
        const scores = s.teams
          ?.map((v, i) => `<div>${esc(v)}<b>${s.scores[i]}</b></div>`)
          .join("");
        const r = s.waiting
          ? "방송 준비 중"
          : s.final
            ? "최종 순위"
            : `${s.r}라운드　·　${esc(s.round)}　　${pad(s.number)} / ${pad(s.total)}`;
        $(".stage").innerHTML =
          `<div class="marquee">★　팔반의 선택　★</div><strong>2026 송년특집 공개경연</strong><div class="crt"><b>${r}</b>
 <h1>${s.waiting ? "정답은 우리 반에 있다!" : s.final ? "오늘의 우승팀" : esc(s.prompt)}</h1></div>
 ${s.final ? ranking.map(({ t, n }) => `<div class="tile">${1 + s.scores.filter((v) => v > n).length}위　${esc(t)}　${n}점</div>`).join("") : s.waiting ? "" : `<div class="tiles">${s.revealed.map((v) => `<div class="tile">${v.rank}위　${esc(v.answer)}　·　${v.count}표　${v.teams.length ? "+" + v.points + "점" : ""}</div>`).join("") || "정답 공개를 기다립니다."}</div><p>${esc(s.notice)}</p><div class="scores">${scores}</div>`}`;
        scene({ phase: "board", ...s });
      }
    } catch {
      $(".link").textContent = "연결 끊김 · 직전 화면 유지 중 · 자동 재연결";
    } finally {
      setTimeout(sync, 1400);
    }
  }
  sync();
}
