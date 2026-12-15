# 쏙쏙 오락실

site/index.html을 브라우저로 열면 설치 없이 실행된다. 게임 올리기로 신뢰할 수 있는 독립형 HTML 또는 ZIP을 선택한다. 업로드한 게임은 이 기기의 해당 브라우저에만 남는다. 원본 파일은 따로 보관한다. 파일 위치나 브라우저를 바꾸면 이전 기록이 보이지 않을 수 있다.

## 게임 추가

- HTML 단일 파일을 권장한다. ZIP은 index.html 또는 유일한 HTML 파일을 시작점으로 사용한다. 기본 상대경로의 CSS, 스크립트, 이미지, 소리를 지원한다.
- 파일 최대 20MB. ZIP 해제 후 최대 32MB, 300개 항목. 선택 썸네일은 PNG, JPG, WebP 3MB 이하.
- 실행 창은 스크립트만 허용하는 sandbox iframe이다. 외부 네트워크, 서버 API, 모듈 경로, 동적 파일 요청, 쿠키와 localStorage에 의존하는 게임에는 적합하지 않다. 신뢰할 수 없는 파일을 검증하는 서비스가 아니다.
- 업로드 목록과 파일은 IndexedDB, 즐겨찾기 및 기록은 localStorage에 보관한다. 업로드 게임은 실행 횟수만 기록한다. 기본 내장 게임은 별도 연동으로 점수를 기록한다.

## 개발

Node.js에서 이 폴더로 이동해 npm ci 후 node build.cjs를 실행하면 저장소의 site/index.html이 생성된다. hub.html, hub.css, hub.js는 대시보드, mini.html은 미니게임, page.html과 draw.js 및 game.js는 틀린그림찾기, Sunset-Tower.html은 제공받은 노을 타워 원본이다. Jua.ttf는 OFL.txt를 따르며 ZIP 처리에 fflate를 사용한다.