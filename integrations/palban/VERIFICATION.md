# 팔반의 선택 0.2 검증 기록

가상 응답만 사용했습니다. 기준 저장소는 doetoeri/Pine의 0b96b26입니다. 재실행 명령과 설치 순서는 README.md를 참조하세요.

|검사|관찰 결과|
|---|---|
|동시 제출|SQLite와 Firestore 에뮬레이터에서 각각 33명과 중복 6건을 동시에 보냈습니다. 저장 33건, 충돌 6건. 같은 요청 재시도는 추가 저장 없이 확인했습니다. 단일 프로세스에서 각각 0.25초와 0.38초가 걸렸습니다.|
|경연|6개 팀, 12문항 3라운드. 응답 13·13·7의 공동순위 1·1·3, 서로 다른 답 2개 합산, 공개 전 정보 차단, 점수 정정, 실행 취소, 종료까지 확인했습니다. 시나리오 최종 점수는 190·160·27·0·0·0점입니다. ZIP의 표 수 방식도 확인했습니다.|
|접근·복구|미인증 관리 요청, 로그아웃, 주관식 승인 전 경연 차단, 무효 선택지, 종이 등록 마감, CSV 수식 처리, 서명 백업과 서버 재시작 복구를 확인했습니다. 임시 본행사 환경에서 리허설 번호와 백업을 거절했습니다.|
|사용자 흐름|Linux Chromium과 WebKit에서 PC 및 360×760 터치 모의 환경을 사용했습니다. 임시 저장, 수정, 오프라인 제출, 저장 직후 응답 유실과 재시도, 관리자 편집, 종이 등록, 승인, 진행석, 칠판 새로고침을 확인했습니다.|
|3D|Chromium WebGL2 SwiftShader에서 1366×768 및 375×812로 3D와 2D 전환, 학생 화면, 공개판 갱신, 공개 요청 경로, 전체 화면을 확인했습니다.|
|인쇄|진행 수첩 4쪽, 안내문 1쪽, 리허설 서식 3쪽. 안내문 PDF를 이미지로 렌더링하여 QR이 개인 리허설 주소로 판독되는지 확인했습니다.|
|PinCon 회귀|기존 Node 검사 195건을 모듈 추가 전후 실행했습니다. 별도 규칙 검사 20건과 13건, Chromium 기존 화면 검사 6건을 포함한 234건이 통과했습니다. 전체 운영 서비스 검증 범위에는 미치지 않습니다.|

## 보완 및 현장 확인

- Firestore 에뮬레이터에서 초기 동시 쓰기 지연을 발견해 프로세스 내 쓰기 직렬화와 저장소 트랜잭션을 적용하고 재검증했습니다. 실제 클라우드 다중 인스턴스 부하와 비용은 확인 전입니다.
- 기존 0.1 브라우저 검사는 로그인 뒤 대기에서 실패했습니다. 이 버전의 사용자 흐름은 새 브라우저 검사로 확인했습니다.
- 실제 학생 33명, 교실 무선망, 스마트폰 실기기, Windows 실행 파일, 전자칠판 하드웨어, 40분 실시간 진행과 실서비스 배포는 검증하지 않았습니다. 실제 행사 전 같은 기기와 네트워크에서 전 과정을 연습하세요.
- Figma 프레임은 열람했으나 원본 손 그림 다운로드에는 403 응답이 왔습니다. 글꼴은 동봉한 공개 라이선스 서체로 대체했습니다. 인쇄물은 리허설용이며 본행사 주소와 문항이 정해지면 관리자에서 새로 발행하세요.

## 자동 검사 출력 발췌

```text
PASS 33 simultaneous ballots + 6 conflicting requests in 0.25s
PASS 3 rounds, 12 questions, ties 1/1/3, 2 picks, undo, final [190, 160, 27, 0, 0, 0]
PASS votes mode, approval barrier, restart, signed backup, CSV, access, logout
PASS 33 simultaneous ballots + 6 conflicting requests in 0.38s
PASS 3 rounds, 12 questions, ties 1/1/3, 2 picks, undo, final [190, 160, 27, 0, 0, 0]
PASS votes mode, approval barrier, restart, signed backup, CSV, access, logout
PASS mobile 360x760, issued ballot, draft reload, edit, offline and post-commit response loss, retry, receipt
PASS desktop admin, editor, rules, host, paper after close, approval, public display, refresh, undo
PASS mobile 360x760, issued ballot, draft reload, edit, offline and post-commit response loss, retry, receipt
PASS desktop admin, editor, rules, host, paper after close, approval, public display, refresh, undo
PASS WebGL2 canvas, 3D/2D switch, mobile, desktop, display update, public request paths, fullscreen
PASS edited types/count, CSV escaping, anonymous receipts, invalid option, restore loss prevention, paper gate, mode/key isolation, live confirmation on temporary data
```
