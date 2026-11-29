# 외출·휴가판 (공유용 웹 버전)

군 복무 D-day·휴가·외출 기록 앱을 친구에게 링크로 보내기 위한 **공용(개인정보 없는) 웹 버전**입니다.
인스타그램이나 카카오톡으로 링크를 받아 열면 바로 쓸 수 있고, 아이폰 Safari에서
**공유 → 홈 화면에 추가**를 누르면 앱처럼 전체 화면으로 실행됩니다. 안드로이드는 Chrome 메뉴의
**앱 설치**로 홈 화면에 추가됩니다.

- 주소: <https://hoon4056.github.io/M--/>
- 데이터: 서버·계정·광고 없음. 입력한 값은 그 기기 브라우저(localStorage)에만 저장되며,
  설정 화면에서 JSON으로 백업·복구할 수 있습니다. 만든 사람의 개인 데이터는 들어 있지 않습니다.
- 오프라인: 첫 방문 뒤에는 서비스 워커(`sw.js`)가 사본을 캐시해, 신호가 약해도 앱이 열립니다.

## 파일

| 파일 | 역할 |
| --- | --- |
| `index.html` | 앱 본체 (CSS·JS·폰트 인라인 단일 파일, `work/vacation-app` 스토어 빌드 산출물) |
| `manifest.webmanifest` | PWA 이름·아이콘·테마 색(`#030A1A`)·standalone 설정 (`start_url`·`scope` 모두 `./`) |
| `icons/` | 홈 화면 아이콘 180·192·512, maskable 512 (아이콘 v4) |
| `sw.js` | 오프라인 캐시(네트워크 우선 → 캐시 폴백) |
| `.nojekyll` | GitHub Pages 가 Jekyll 처리 없이 파일을 그대로 올리도록 함 |

배포본을 갱신할 때는 `work/vacation-app`에서 `python3 build.py --store`로 `dist-store/index.html`을
다시 만든 뒤, 이 폴더의 `index.html`을 교체하고 `sw.js`의 `CACHE` 날짜를 올려 `main`과 `gh-pages`에
push해 주세요.
