# Subio — AI 영상 자막 생성·번역 앱

GitHub Pages에 공개되는 Subio 계정 관리·서비스 안내 페이지입니다. 영상 자막 생성·번역은 Android APK에서만 사용할 수 있습니다.

- 웹에서 Google 계정, 공급자 키, 코인 내역과 충전을 관리할 수 있습니다.
- 영상 자막 생성·번역, 미리보기와 SRT 저장은 Android APK에서 제공합니다.
- 공급자 API 비용은 사용자가 등록한 키의 공급자 계정에 청구됩니다.

웹페이지의 HTML/CSS/JavaScript는 브라우저에 전달되고 공개 저장소에서도 볼 수 있습니다. 변환 UI를 제거해도 웹 코드나 배포된 APK를 완전히 숨길 수는 없습니다.

## Android APK

[최신 Subio APK 다운로드](https://github.com/forwin-arch/subio-downloads/releases/download/v0.1.15/Subio.apk)

## 웹 배포

`main` 브랜치에 변경을 push하면 GitHub Actions가 GitHub Pages에 정적 사이트를 배포합니다.

공개 웹 주소는 `https://forwin-arch.github.io/subio-site-migration/`입니다.

개인정보 처리방침: `https://forwin-arch.github.io/subio-site-migration/privacy.html`

## Google 검색

- 공개 sitemap: `https://forwin-arch.github.io/subio-site-migration/sitemap.xml`
- Google Search Console에 URL 접두어 속성 `https://forwin-arch.github.io/subio-site-migration/`을 등록하고 소유권을 확인한 다음, Sitemaps 보고서에서 위 sitemap을 제출합니다.
- 이 GitHub Pages 사이트는 `/subio-site-migration/` 하위 경로입니다. `robots.txt`는 호스트 루트 `https://forwin-arch.github.io/robots.txt`에서 제공되어야 하며 이 프로젝트 저장소만으로 그 호스트 루트 파일을 변경할 수 없습니다. 호스트에 별도 robots 정책이 없다면 기본 크롤링 허용을 사용하세요.
- Search Console sitemap 제출은 색인 요청의 힌트일 뿐입니다. Google이 크롤링·색인·검색 순위를 보장하지 않습니다. 한국어/영어 선택은 동일 URL의 화면 언어 전환이므로 영어 검색용 별도 URL/hreflang은 아직 없습니다.
