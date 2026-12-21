# 변경 기록

## 2026-12-21 · 사과 버튼 겹침 수정

- 주민 선물·먹기용 '사과' 버튼(#fruitDrag)이 오른쪽 위 '가방' 버튼을 가리던 문제를 고쳤다. webapp/forest/index.html에서 사과 버튼을 가방·메뉴 아래 줄, '그림' 버튼 왼쪽으로 옮겼다(348px 이하 화면에서는 그림 버튼과 같은 줄 유지).

## 2026-12-21 · 그래픽 업그레이드와 전투 표현

- 그래픽: webapp/forest/diorama/world.js에 ACES 톤매핑(노출 1.12), 따뜻한 태양광·림라이트 강화, 안개 밀도 완화, 그림자 카메라 축소로 그림자 선명도 개선(맵 크기 유지), 빛 입자 가산 블렌딩·반짝임, 떨어지는 꽃잎 입자(모바일 90/PC 180) 추가. 모바일 성능 설정(픽셀 비율 1.25, 그림자 맵 512 등)은 유지했다.
- 전투 표현: 공격·피격 시 타격 링과 입자(hitFx), 피격 넉백, 피격 캐릭터 크기 펄스, 화면 흔들림(공격 0.1/포효 0.42/피격 0.34)을 world.js와 play.js damage/strike에 추가했다. 기존 피격 화면 플래시와 타격음은 그대로다.
- forest/index.html의 world.js·play.js 캐시 버전을 gfx1로 갱신했다.

## 2026-12-21 · 플레이테스트 수정 5종

- 말풍선이 하단 힌트를 가리지 않도록 webapp/forest/diorama/world.js의 말풍선 배치 하한을 화면 하단 225px 위로 제한했다.
- 주민 이름표를 항상 표시한다. 겹침·거리로 숨기던 조건을 풀고(거리 18 이내), '이름 · 하는 일' 형태로 바꾸고 배경 알약을 붙였다.
- HUD 설명 추가: play.js에서 '배'를 '🍎 포만감', '♥'를 '♥ 체력'으로 표시하고, index.html 오른쪽 위 버튼에 아이콘·제목·aria-label을 붙였다. HUD DOM 갱신은 값이 바뀔 때만 한다.
- 모바일 성능: 픽셀 비율 1.45→1.25, 그림자 맵 1024→512, 안티앨리어싱 끔, 바닥 텍스처 2048→1024, 빛 입자 530→240.

## 2026-12-21 · 첫 목표 힌트

- 처음 시작하면 뭘 해야 할지 알 수 있도록 webapp/forest/diorama/living.js의 힌트에 1일차 첫 목표 '사과 3개 따기 (n/3)'를 표시했다. 시작 사과 4개는 세지 않고 새로 딴 개수만 세며, 달성하거나 2일차가 되면 기존 힌트로 돌아간다. 시간 정지·특수 행동·배고픔 힌트가 우선한다. forest/index.html의 living.js 캐시 버전을 갱신했다.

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
- 2026-12-21 디오라마 시각 개선. art/sculpt.py, Fable.blend, sculpt.js에서 7종 의상과 갈기를 정교화했다. atelier.js, world.js, fable.js, canopy.js, flow.js 및 forest/index.html에 재질·광원·연못 반사와 시야 보정을 적용했다. 털의 점 노이즈와 겹친 나무로 주인공이 가려지는 문제를 줄였다.
- 2026-12-21 동기화 중단 해소. 원격 99f1afc의 플레이테스트 수정과 로컬 디오라마 패치를 백업 후 결합했다. world.js의 모바일 설정과 재질, forest/index.html의 HUD와 스크립트 로딩을 함께 유지했다.
