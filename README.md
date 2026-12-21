# Duo · 부부 홈페이지와 괴물의 숲

Codex와 Muse가 **같은 프로젝트를 차례로** 사용한다. main 한 개를 사용하고 GitHub 전송과 수신은 소유자가 직접 실행한다. 처음에는 AGENTS.md와 DEV_STATUS.md를 읽는다.

## 최근 패치 · 2026-12-21

사과 버튼이 가방 버튼을 가리지 않게 아래 줄로 옮겼다. 새 게임은 빈 숲에서 시작한다. 1일차에는 사자와 토끼만 있고, 날이 지날수록 나무와 꽃이 자라고 연못이 넓어지며, 피기부터 보이개까지 주민이 한 명씩 찾아온다. 사과를 모아 울타리, 벤치, 등불로 숲을 꾸밀 수 있다. 기존 저장은 완성된 마을 그대로 이어진다. 그래픽이 따뜻해졌다. 톤매핑과 조명을 다듬고 꽃잎이 흩날리며, 공격·피격 때 타격 링, 넉백, 화면 흔들림이 생겼다. 괴물의 숲 디오라마 패치로 일곱 주민의 의상과 재질을 다듬었다. 낮에는 나뭇잎 사이로 그림자가 움직이고 연못에 주민이 비친다. 해가 지면 집 창문이 빛나고 반딧불이가 나타난다.

괴물의 숲에서 기본 속도로 하루를 보내는 시간이 2분 30초에서 **4분**으로 늘어났다. 주민 행동, 사건, 배고픔은 기존의 0.625배 속도로 진행된다. 사자를 직접 움직이는 속도와 기존 저장 데이터 형식은 그대로다. 첫날에는 화면 아래 힌트에 첫 목표 **'사과 3개 따기'**와 진행도가 표시되고, 달성하면 기존 힌트로 돌아간다.

[변경 이력](CHANGELOG.md) · [검증 결과와 다음 작업](DEV_STATUS.md) · [게임 규칙](GAME_DESIGN.md)

## 일상 작업

1. 작업 시작 또는 AI 전환 직전에 check.bat로 미반영 변경을 확인한다. 변경이 없으면 pull.bat를 실행한다. 같은 PC에서 프로젝트를 그대로 이어갈 때도 최신 상태를 확인할 수 있다.
2. AI에 이 README가 들어 있는 Duo 폴더를 열어 준다. 작업을 마치면 소스와 문서를 갱신하고 apply.bat로 로컬 반영 후 테스트한다.
3. 소유자가 check.bat와 변경 내용을 검토하고 push.bat를 실행한다. 첫 YES는 로컬 반영과 커밋, 두 번째 YES는 전송이다. 이미 커밋한 변경만 있는 경우 전송만 확인한다. 전송에 실패한 로컬 커밋은 남아 있으므로 원인을 해결하고 push.bat를 다시 실행한다.
4. 다른 AI에는 DEV_STATUS.md의 다음 작업을 전달한다. 두 도구를 동시에 열어 수정하지 않는다.

| 파일 | 동작 |
| --- | --- |
| check.bat | 로컬 변경과 제외 범위 확인. 네트워크 작업 없음 |
| apply.bat | 공유 소스와 Tomcat 중 한쪽에서만 바뀐 파일을 다른 쪽에 복사. 커밋과 푸시 없음 |
| push.bat | 공개 범위, 원격 이력과 공유 대상 검사 후 로컬 커밋 및 전송 |
| pull.bat | 미반영 변경이 없고 최신 main으로 바로 이동할 수 있을 때만 다운로드 및 로컬 반영 |
| rollback.bat | 직전 커밋의 파일 내용으로 새 로컬 복구 커밋 생성. 필요할 때 소유자가 push.bat 실행 |
| setup.bat | 최초 계정 인증 및 비공개 저장소 연결 재개 전용. 평소에는 사용하지 않는다 |

이전 버전 복구는 미커밋 작업을 취소하는 기능이 아니다. 처음 한 커밋만 있으면 복구할 대상이 없다. 복구 직후 다시 복구하면 직전 상태로 돌아간다. GitHub에 올리지 않은 로컬 커밋이 앞서 있으면 pull이 중단된다. 수정 내역과 차이를 비교하고 먼저 공유할 방향을 정한다.

## 폴더와 실행

- webapp/ 아래 파일은 Tomcat의 webapps/duo에 대응한다. webapp/forest가 괴물의 숲이고 webapp/index.html이 홈페이지다. 공통 기준 폴더에는 실제 개인 데이터가 없다.
- 이 PC에서만 쓰는 경로는 C:\Program Files\Apache Software Foundation\Tomcat 10.1\webapps\duo 이다. 기존 Tomcat, Java 17, MariaDB 및 초대 코드 설정을 유지한다. 컴퓨터가 켜져 있고 서버가 실행 중이어야 한다.
- 홈페이지는 [로컬 홈페이지](http://localhost:8080/duo/#forest), 게임은 [괴물의 숲](http://localhost:8080/duo/forest/index.html)에서 확인한다. 모바일은 같은 네트워크에서 PC의 LAN 주소를 사용한다. 다른 접속 주소에서는 브라우저 저장이 다를 수 있다.
- 코드 테스트는 Chrome과 Node.js를 쓴다. 게임 화면만 볼 때 webapp/forest/index.html을 파일로 열 수 있다. JSP와 DB 연동은 기존 Tomcat에서 확인한다.
- tests/는 격리된 Chrome 프로필로 동작한다. PowerShell에서 아래처럼 실행한다. 기존 Playwright가 있으면 재설치할 필요가 없다. 별도 PC에서는 Playwright와 Chrome을 마련한다.

~~~powershell
$env:NODE_PATH="$env:USERPROFILE\Documents\Codex\DuoStudio\ForestTech\node_modules;$env:USERPROFILE\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules"
node tests/field.cjs
node tests/new.cjs
node tests/studio.cjs
node tests/full.cjs
~~~

테스트 명령의 다음 인자로 로컬 Tomcat 게임 주소를 전달할 수도 있다. 기본 테스트는 실제 개인 게임 저장을 사용하지 않는다. tests/full.cjs는 생존 수치를 보정하며 결말을 검증한다. art/sculpt.py는 Blender에서 실행하면 art/Fable.blend와 webapp/forest/diorama/sculpt.js를 갱신한다. 기존 모델 수작업 변경을 덮지 않도록 사본에서 실행한다.

## 최초 연결과 보호

- Windows 배치 파일은 Node.js, 사용자 문서의 Codex\DuoStudio\GitHub 아래 git\cmd\git.exe와 bin\gh.exe를 사용한다. AI 실행기와 독립적으로 쓴다. GitHub CLI 사용자 설정은 같은 도구 폴더의 profile에 둔다. 해당 폴더는 복사하거나 공유하지 않는다. Duo에서 node tools/sync.cjs auth로 연결을 확인한다. Windows 사용자별 DPAPI로 인증 파일을 보관하며 원격 작업 동안만 풀고 종료 시 다시 암호화한다. 강제 종료 시 평문 hosts.yml이 남을 수 있어 다른 작업 종료를 확인한 후 인증 확인을 다시 실행한다. 코드는 최초 승인용이며 토큰은 프로젝트에 넣지 않는다. 계정 또는 PC 변경, 인증 취소·만료 시 재승인이 필요할 수 있다.
- GitHub에 연결되지 않은 로컬 기준 저장소에서는 setup.bat가 인증된 계정의 duo-forest 비공개 저장소 신규 생성 및 최초 푸시를 요청한다. 같은 이름의 원격을 임의로 재사용하지 않는다. GitHub에서 새로 복제한 경우 기존 서버에 대응하는 webapp 경로와 JDBC 설정을 먼저 준비한다. 새 PC에서 빈 Tomcat을 대상으로 양방향 동기화를 실행하지 않는다.
- 운영용 WEB-INF, 초대 코드, DB 연결, 저장과 게임 사본을 GitHub에 올리지 않는다. JDBC URL은 기존 로컬 JSP에서만 읽는다. 상세 내용은 DATABASE.md를 참고한다. GitHub 저장소 하나만으로 개인 사이트를 복구할 수 없다.
- 새 리소스는 tools/assets.json의 허용 경로와 .gitignore를 함께 검토한다. 민감한 값 검사는 보조 장치다. 전송 전 변경된 소스와 파일 이름을 사람이 검토한다. 프로그램과 비밀 설정은 제외한다.
- 파일 반영 전 바뀌는 파일은 .git/duo-backups 아래 로컬에만 보관한다. JDBC 주소가 포함될 수 있어 외부에 공유하지 않는다. 충돌 시 양쪽 상태를 보존하며 멈춘다. 원격 변경과 내 변경을 수동으로 검토하고 통합한다. 강제 푸시와 강제 초기화는 사용하지 않는다.
- 다른 작업 중 배치를 실행하지 않는다. 실행 중 강제 종료됐다면 .git/duo-sync.lock, 백업 및 Git 상태를 확인한다. 실제 동기화가 종료된 것을 확인하기 전에는 잠금을 해제하지 않는다. 쓰기 권한 오류가 나면 기존 권한을 가진 계정으로 다시 실행한다.

## Muse 클라우드에서 이어가기

- Windows 로그인과 배치는 별도 컴퓨터에 전달되지 않는다. 공개 저장소 https://github.com/Lee-Kwon-Neung/duo-forest 에서 로그인 없이 main의 Code → Download ZIP을 사용하거나 Windows에서 받은 소스 ZIP만 전달한다. GitHub 암호, 토큰, 도구 폴더, 실제 서버 폴더는 전달하지 않는다.
- Muse에는 AGENTS.md와 DEV_STATUS.md를 먼저 읽고 수정한 파일만 원래 경로대로 돌려달라고 요청한다. 기준 커밋을 기록한다. 원격 변경이나 자동 업로드는 금지한다.
- Windows에서 기준 커밋과 git rev-parse HEAD가 같고 check.bat가 깨끗할 때만 변경 파일을 별도 폴더에서 비교한 뒤 Duo에 반영한다. 삭제 및 실행 파일은 개별 검토한다. 이후 check.bat → apply.bat → 로컬 테스트 → push.bat 순서로 진행한다.
