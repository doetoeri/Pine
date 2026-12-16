# 학급조사 × 팔반의 선택 0.2

고촌고등학교 1학년 8반 · 팔반주체학생회의 · 2026 송년특집 공개경연

PinCon 저장소 `doetoeri/Pine`의 `integrations/palban`에 놓는 독립 앱입니다. 33명·6팀·3라운드·12문항 기준입니다. 학급회장용 40분 진행표는 `MANUAL.pdf`에 있습니다. 11월 9일 배점 제안과 첨부 ZIP의 표 수 득점은 전환할 수 있습니다. 문항은 확정 전입니다.

## 1. 내 PC에서 리허설

압축을 풀고 모듈 디렉터리에서 실행합니다. Python 3.11 이상을 권장하며 검증은 3.12.14에서 했습니다. 번들 및 글꼴이 포함되어 Node 설치 없이 실행할 수 있습니다. Windows에서는 Python 설치 후 `시작-Windows.cmd`를 사용할 수 있습니다.

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements-local.txt
python app.py
```

Windows PowerShell 수동 실행

```powershell
py -3 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements-local.txt
.\.venv\Scripts\python.exe app.py
```

|화면|로컬 주소|
|---|---|
|학생|http://127.0.0.1:8765/|
|조사본부|http://127.0.0.1:8765/admin|
|종이 응답|http://127.0.0.1:8765/paper|
|학급회장 진행석|http://127.0.0.1:8765/host|
|전자칠판|http://127.0.0.1:8765/board|
|조사용 QR|http://127.0.0.1:8765/qr.png|

- 로컬 기본값은 **빈 리허설**입니다. 터미널에 출력된 임시 암호로 관리자에 로그인하고 문항 확인 → 참여증 발급 → 즉시 인쇄 → 온라인 조사 열기 순서로 진행합니다. 암호를 지정하지 않으면 재시작 때 새로 생성됩니다. 브라우저에서 카메라나 마이크 권한은 필요하지 않습니다.
- `Ctrl+C`로 종료합니다. 같은 저장소로 다시 실행하면 이어집니다. 새 연습이 필요하면 `EVENT_DATA`를 다른 빈 경로로 지정합니다. 기본 `private/rehearsal.db`와 `private/rehearsal.key`를 보존하세요. 0.1 DB를 이 앱에서 열거나 덮어쓰지 마세요. 0.1 압축에 기존 응답 DB는 없었으며 과거 DB 변환기는 제공하지 않습니다.
- localhost QR은 PC 전용입니다. 수업 배포용 QR은 아래 별도 HTTPS 설치 후 **접수 관리 → 조사 QR 저장** 또는 **인쇄 · 백업 → QR 안내문 인쇄**에서 발급합니다. 이 QR에 암호나 참여번호는 없습니다. 휴대전화로 열어 표시되는 도메인과 모드를 확인하세요.
- 관리자 화면은 수업용 공개 PC에 로그인하지 마세요. 전자칠판은 별도 브라우저 프로필에서 `/board`만 엽니다.

## 2. 배포 전 설정

실제 학생 데이터와 운영 배포는 승인 후 진행합니다. 기존 PinCon의 Firebase 프로젝트·공개 호스팅·서비스 워커·도메인 루트를 수정할 필요가 없습니다. 원본 사이트는 정적 PWA여서 Python 모듈 통째로 정적 호스팅에 올려서는 안 됩니다. 서버와 웹 리소스를 같은 전용 HTTPS 원점에서 제공하세요.

|환경변수|의미|
|---|---|
|EVENT_LIVE|기본 0. 1이면 별도 본행사 데이터와 확인 대화상자 사용|
|EVENT_URL|고정 HTTPS 원점. 예시는 `https://survey.example.org`. 하위 경로·쿼리 제외. QR과 요청 출처 검사에 사용|
|EVENT_ADMIN|행사 전용 관리자 암호. 본행사 또는 Vercel에서 20자 이상. 매번 새로 생성한 무작위 값 사용|
|EVENT_SECRET|세션·백업 서명 비밀키. 본행사 또는 Vercel 32자 이상. 관리자 암호와 별개로 생성하고 복구용으로 안전하게 보관|
|EVENT_DATA|SQLite 영구 디렉터리. 기본은 `private`. 공개 디렉터리 밖에 두기|
|EVENT_STORE|기본 local. Firestore 사용 시 `firestore`|
|EVENT_PROJECT_ID, EVENT_SERVICE_ACCOUNT|행사 전용 Firestore 프로젝트 ID와 그 프로젝트의 서비스 계정 JSON 전체. 서버 비밀 저장소 전용|
|EVENT_HOST, EVENT_PORT|Waitress 기본 127.0.0.1, 8765. 컨테이너 내부에서는 필요에 따라 0.0.0.0과 할당 포트 지정|

각 비밀값은 `python -c "import secrets; print(secrets.token_urlsafe(36))"`을 따로 실행해 만들 수 있습니다. 저장소나 클라이언트 환경변수에 넣지 않습니다.

### A. 영구 디스크가 있는 Python 서버

1. 압축을 비공개 디렉터리에 풉니다. 앞의 로컬 설치와 동일한 가상 환경을 만든 뒤 서비스 관리자에서 환경변수와 비밀값을 주입합니다. 최초 리허설에는 `EVENT_LIVE=0`을 씁니다.
2. 영구 볼륨의 전용 디렉터리에 서버 계정만 접근하도록 설정하고 `EVENT_DATA`를 연결합니다. 한 대의 Waitress 서버로 `python app.py`를 실행합니다. 여러 인스턴스가 서로 다른 로컬 파일을 쓰면 안 됩니다.
3. HTTPS 프록시가 모든 경로를 앱으로 전달하게 하고 원래 Host를 유지합니다. 캐시 우회, 외부 요청 제한, 요청 본문 비기록, 최소 로그 보존을 적용합니다. 앱 포트를 인터넷에 직접 노출하지 않습니다. 시스템 서비스의 자동 재시작을 켭니다.
4. 승인과 리허설 완료 후 본행사 원점과 별도 키, `EVENT_LIVE=1`을 지정해 재시작합니다. `/api/info`가 live이며 처음에는 접수 0건인지 확인합니다. 본행사 DB에는 리허설 설정도 자동 복사되지 않습니다. 승인 문항과 규칙을 본행사 관리자에서 다시 확인합니다.

### B. PinCon과 분리한 Vercel + Firestore

1. 승인된 별도 Firebase 프로젝트와 Firestore 데이터베이스를 준비합니다. **해당 전용 프로젝트만** `firestore.palban.rules`로 클라이언트 접근을 차단합니다. PinCon 공용 규칙을 이 파일로 교체하면 기존 서비스가 중단됩니다. 서버는 필요한 데이터 읽기·쓰기 권한을 보유한 전용 서비스 계정을 사용합니다.
2. Vercel 새 프로젝트의 루트를 `integrations/palban`으로 설정합니다. Python 함수 진입점은 `api/index.py`, 번들은 `npm ci` 및 `npm run build`, 출력은 `public`입니다. `vercel.json`과 `requirements.txt`를 포함합니다. 영구 저장에는 Firestore가 필수입니다. 미리보기와 본행사의 URL, 계정, 키를 분리하고 `FIRESTORE_EMULATOR_HOST`를 설정하지 않습니다.
3. `EVENT_STORE=firestore`와 표의 서버 전용 값을 주입합니다. Firebase 컬렉션은 `palbanRehearsal2026`과 `palbanLive2026`으로 구분됩니다. 문서 `settings`, `tokens`, `responses`, `board`를 한 트랜잭션으로 관리합니다. 서비스 계정은 클라이언트 규칙을 우회하므로 전용 프로젝트와 IAM 범위를 확인합니다.
4. 미리보기에서 로그인·발급·동시 제출·새로고침·백업·복원·공개판과 기능 라우팅을 재시험합니다. 함수 인스턴스 간 트랜잭션 경합, 요청 제한, 최대 실행 시간, 읽기 과금과 로그 보존을 확인합니다. 무료 한도를 보장하지 않습니다. 실서비스의 Vercel 배포와 다중 인스턴스 검증은 수행하지 않았습니다.

### 독립 배포 확인표

- `/api/info`, `/state`, `/assets/main.js`, `/assets/scene.js`, `/qr.png`의 형식과 상태 코드를 확인합니다. 비로그인 `/api/admin`과 `/api/backup`은 401이어야 합니다. 소스·DB·키 경로는 제공하지 않습니다.
- 전용 리허설 DB에서만 허구 응답으로 점검합니다. 실데이터로 부하 시험을 하지 않습니다. 본행사 코드를 학급에 전달하기 전에 백업 복구와 기기 접속을 확인합니다.
- 백업은 서명된 JSON이며 암호화되어 있지 않습니다. 신청 번호 원문과 이름은 포함하지 않지만 주관식 원문이 포함됩니다. 암호화 보관하고 복구 키를 별도로 지킵니다. 일회용 번호는 인쇄 직후 숨기세요.
- 관리자 쿠키는 HttpOnly·SameSite Strict, HTTPS에서는 Secure이며 유효 기간은 4시간입니다. 비밀번호가 바뀌면 기존 로그인이 무효화됩니다. 앱은 접근 IP와 응답 내용을 로그로 쓰지 않지만 프록시·호스팅의 별도 로그가 남을 수 있습니다.
- 기기 임시저장은 응답과 요청 키만 보관합니다. 참여번호 자체는 보관하지 않습니다. 성공 시 지우고 24시간 지난 임시 응답은 조사 페이지 재방문 시 정리합니다. 공유 기기에서는 조사 후 사이트 데이터를 삭제합니다.
- 퀴즈쇼 조회는 약 1.4초 간격입니다. 3D는 최근 세 개를 표시하고 전체 공개 내역은 2D로 확인합니다. 한 번에 한 답만 공개하고 칠판 표시를 확인한 뒤 다음 답을 엽니다. 실행 취소는 최근 100동작 또는 약 550KB의 이력 범위입니다.

## 3. 개발 및 재검증

```sh
npm ci
npm run build
python -m pip install -r requirements-test.txt
python tests/boundaries.py
python tests/rehearsal.py
python -m playwright install chromium webkit
CHROMIUM="$(python -c 'from playwright.sync_api import sync_playwright; print(sync_playwright().start().chromium.executable_path)')" python tests/browser.py
ENGINE=webkit python tests/browser.py
CHROMIUM=/usr/bin/chromium python tests/webgl.py
FIRESTORE_EMULATOR_HOST=127.0.0.1:8799 python tests/rehearsal.py --emulator
```

브라우저 테스트의 기본 실행 파일은 `/usr/bin/chromium`입니다. OS에 맞게 `CHROMIUM` 경로를 조정합니다. WebKit은 Playwright 런타임과 운영체제 의존 라이브러리가 필요합니다. 마지막 명령은 해당 포트에서 격리 Firestore 에뮬레이터를 시작한 뒤에만 실행합니다. 테스트는 임시 디렉터리와 무작위 데모 프로젝트를 사용합니다.

## 4. 구조와 이력

- `domain.py`가 첨부 0.1의 Counter 집계, 표 수 부여, 주관식 승인·병합, 일회용 증표 원칙을 확장합니다. `questions.json`은 첨부 원본 그대로이며 첫 생성에만 쓰입니다. 관리자 수정은 DB에 저장합니다.
- `storage.py`는 SQLite 트랜잭션과 Firestore 어댑터를, `app.py`는 로그인·권한·CSRF 방어·서명 백업·CSV·QR을 처리합니다. `src/scene.js`가 Three.js 렌더링을 담당합니다. `src/survey.js`, `admin.js`, `board.js`, `print.js`가 각각 입력과 표시를 처리합니다.
- 0.1 → 0.2에서 조사 단계와 응답 검토, 재전송 확인, 문항 편집, 별도 종이 마감, 공개 승인, 공동순위 배점, 팀 입력, 행동 취소, 게임 복구, 서명 백업과 3D·2D를 추가했습니다. PinCon 원본과 통합하는 변경은 이 모듈 안에만 있습니다.
- 시각 자료의 근거는 Figma `11:125`, `14:160`의 문구·색상·구성, 제공한 두 PDF, 11월 9일 배점 설명입니다. 일반 인쇄본의 주관식 10~12번과 리허설의 4·8·12번이 달라서 현재 설정에 맞춰 인쇄합니다. 손 일러스트와 원본의 식별 불가 글꼴은 미포함입니다.
- Black Han Sans와 Nanum Myeongjo는 SIL Open Font License 1.1, Three.js는 MIT입니다. 고지문은 `public/fonts`, `public/THREE-LICENSE.txt`에 들어 있습니다. 목재, 종이, 금속 표현과 방송 효과는 절차적으로 생성하며 음향은 Web Audio를 사용합니다. 외부 CDN이나 추적 도구를 호출하지 않습니다.

