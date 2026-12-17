// All examples are fictional and isolated from the live feed.
const teams = [
  "오로라",
  "스펙트럼",
  "하이파이브",
  "에이스",
  "포커스",
  "블루문",
];
const base = {
  teams,
  round: 2,
  scores: [45, 65, 50, 60, 40, 55],
  submitted: teams.map(() => false),
};
const question = {
  ...base,
  stage: "reveal",
  index: 4,
  prompt: "시험이 끝난 뒤 가장 하고 싶은 일은?",
  shown: [],
};
const first = {
  name: "늦잠 자기",
  rank: 1,
  n: 14,
  ballots: 33,
  winners: [0, 2, 5],
  points: 10,
};
const second = {
  name: "친구와 놀기",
  rank: 2,
  n: 9,
  ballots: 33,
  winners: [0, 1, 5],
  points: 6,
};
const sample = [
  [0, { ...base, stage: "ready", round: 1 }],
  [3.65, { ...base, stage: "collect", limit: 2 }],
  ...[1, 4, 0, 3, 5, 2].map((_, i, order) => [
    6.05 + i * 0.32,
    {
      ...base,
      stage: "collect",
      limit: 2,
      submitted: teams.map((_, j) => order.indexOf(j) <= i),
    },
  ]),
  [8.85, question],
  [10.75, { ...question, scores: [55, 65, 60, 60, 40, 65], shown: [first] }],
  [
    13.65,
    { ...question, scores: [61, 71, 60, 60, 40, 71], shown: [first, second] },
  ],
  [16.6, { ...base, stage: "break", scores: [76, 92, 79, 84, 67, 92] }],
  [
    21.4,
    {
      ...base,
      stage: "final",
      round: 3,
      scores: [124, 146, 131, 140, 107, 152],
    },
  ],
];
export const reel = sample.map(([time, view]) => ({ time, view }));
export const runtime = 28;
