import { esc } from "./common.js?v=survey-monitor";

export function ruleCard({
  slide,
  mode,
  tie,
  teams,
  scale,
  rounds,
  multipliers,
}) {
  const voteMode = mode === "votes";
  const rule = scale[slide - 1];
  const howMany = rounds.reduce((sum, count) => sum + count, 0);
  const ranks = tie === "dense" ? "1위 · 1위 · 2위" : "1위 · 1위 · 3위";
  const description =
    slide === 0
      ? "매 라운드, 팀 대표 한 명이 네 문제의 답을 모아 제출하세요."
      : voteMode
        ? "문제마다 답을 하나씩 고르세요."
        : rule.limit === 1
          ? "문제마다 답을 하나씩 고르세요."
          : `문제마다 서로 다른 답을 ${rule.limit}개씩 고르세요.`;
  const boxes = (items) =>
    `<div class="rule-boxes">${items
      .map(
        ([label, value]) =>
          `<div><span>${esc(label)}</span><strong>${esc(value)}</strong></div>`,
      )
      .join("")}</div>`;
  let example;
  let details;
  if (slide === 0) {
    details = boxes([
      ["참가", `${teams}팀`],
      ["경연", "3라운드"],
      ["전체", `${howMany}문항`],
    ]);
    example = voteMode
      ? "공개된 답을 맞히면 그 답의 득표수에 문항 배율을 곱한 점수를 얻습니다."
      : `표 수가 같은 답은 공동순위입니다. 예를 들어 8표 · 8표 · 5표면 ${ranks}입니다.`;
  } else if (voteMode) {
    const multiplier = multipliers[0];
    details = boxes([
      ["가상의 응답", "8표"],
      ["문항 배율 예시", `×${multiplier}`],
      ["예시 점수", `${8 * multiplier}점`],
    ]);
    example = "점수는 정답의 득표수 × 현재 문항의 배율입니다.";
  } else {
    details = boxes(
      rule.points.map((points, index) => [`${index + 1}위`, `${points}점`]),
    );
    const sample = rule.points.slice(0, rule.limit);
    const expression =
      sample.length === 1
        ? `가령 1위 답을 맞히면 ${sample[0]}점!`
        : `가령 ${sample.map((_, i) => `${i + 1}위`).join("와 ")} 답을 맞히면 ${sample.join(" + ")} = ${sample.reduce((a, b) => a + b, 0)}점!`;
    example = expression;
  }
  return `<section class="rule-screen">
    <header class="rule-kicker"><span>팔반의 선택 · 게임 규칙</span><span>${slide + 1} / 4</span></header>
    <div class="rule-copy">
      <h1>${slide ? `${slide}라운드 · ${rounds[slide - 1]}문항` : "우리 반의 답을 맞혀라!"}</h1>
      <p>${esc(description)}</p>
    </div>
    ${details}
    <div class="rule-example"><b>${slide === 0 ? "득점 방법" : "가상 예시"}</b><span>${esc(example)}</span></div>
  </section>`;
}
