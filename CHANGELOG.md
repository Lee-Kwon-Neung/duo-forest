# 변경 기록

## 2026-12-21 · 순차 개발 환경

- Codex와 Muse가 같은 기준본을 사용하도록 webapp, tests, art, tools, 사용자용 배치 6개와 개발 문서를 구성했다.
- 개인 데이터 혼입 방지를 위해 .gitignore, tools/assets.json과 tools/sync.cjs에 공유 제한을 적용했다. JSP 3개의 실제 DB 주소는 로컬에서만 유지한다.
- 양쪽 변경 충돌, 미반영 파일 덮어쓰기, 원격 이력 변경을 막기 위해 사전 검사, 변경 백업, 빠른 전진 전용 수신과 복구 커밋을 도입했다. 운영 DB 및 게임 규칙 변경 없음.

## 5.0 · 살아 있는 마을

- forest/diorama/fable.js, sculpt.js, world.js에 Blender 부품과 연출, 주민 목표, 건설과 관계, 꿈과 뱃속 생활을 추가했다.
- canopy.js, flow.js, play.js, wild.js, remaster.js, paper40.js, life3.js에서 이동, 신체 특징, 오디오와 촬영 충돌을 고쳤다.

## 4.0 · 종이 너머

- forest/diorama/paper40.js와 장면별 음악 12곡을 추가했다. 이야기 선택, 증언, 그림 개입과 하루 극장이 핵심이다.
- 위 이력은 기존 개발 기록을 요약한 내용이다. Git 기준 이력은 5.0 공유본부터 시작한다.
- 최초 연동 검증 후 tools/sync.cjs, setup.bat에 Windows 사용자별 인증 파일 보호와 재사용을 적용했다. README.md와 AGENTS.md에 Muse 클라우드 인수인계 방법을 추가했다.
- 2026-12-21 저장소 공개로 인한 동기화 차단을 해결하기 위해 tools/sync.cjs에서 Lee-Kwon-Neung/duo-forest만 공개 예외로 허용하고 전송 전 경고를 추가했다. README.md에 공개 접근 방법을 반영했다.
- 2026-12-21 빠른 진행을 완화하기 위해 webapp/forest/diorama/play.js에서 세계 시간과 조작 시간을 분리했다. forest/index.html의 스크립트 캐시 버전도 변경했다.
