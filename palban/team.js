import { root, path, title } from "./common.js?v=host-answers";

root.innerHTML = `<section class="paper">
  ${title("팔반의 선택", "참여자 안내", "팀끼리 답을 정한 뒤 사회자에게 알려 주세요. 사회자가 진행석에서 한 문제씩 입력합니다.")}
  <a href="${path("board")}">전자칠판 보기 →</a>
  <a href="${path("survey")}">학급조사 참여 →</a>
</section>`;
