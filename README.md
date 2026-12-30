# 🐻 똑심 마음연구소 — 사이트 소스

> 크몽 연동 심리검사 소개 사이트 (아이 학습·공부법 검사는 별도 사이트 똑심마인드 키즈)  
> Firebase Hosting으로 공개

## 🔗 링크

- **사이트 주소**: https://talksimmind.web.app/ (Firebase 프로젝트 `un-rights-game`의 `talksimmind` 사이트)
- **옛 주소**: `https://5344-lang.github.io/page/` (새 주소로 넘기는 이동 페이지만 있음)
- **크몽 문의**: https://kmong.com/gig/766983 (검사·패키지별 상품은 `site/js/links.js`의 `KMONG`, `kmongUrlFor`)
- **똑심마인드 키즈**: https://talksimmind.web.app/kids/

## 📁 파일 구조

```
site/
├── index.html          ← 메인 홈 (전체 검사 라인업 + 패키지 + 퀴즈 팝업)
├── css/
│   └── style.css       ← 공통 스타일시트 (어스 톤, 반응형)
├── js/
│   └── main.js         ← 퀴즈 모달 + 스크롤 리빌 + 모바일 메뉴
└── pages/
    ├── tci.html         ← TCI 기질 및 성격검사 (대표 검사)
    ├── kocean.html      ← K-OCEAN 5요인 성격검사
    ├── golden.html      ← GOLDEN 골든성격유형검사
    ← rs.html           ← RS 회복탄력성검사
    ├── kiri.html        ← KiRi 통합적 대인관계검사
    ├── pai.html         ← PAI / PAI-A 성격평가 질문지
    ├── cst.html         ← CST 성격강점검사
    ├── sct.html         ← SCT 문장완성검사 (리뷰 이벤트)
    ├── mlst.html        ← MLST-II 학습전략검사 (초등/청소년/대학생)
    └── kcmii.html       ← KCMII-2 대학전공선택검사 (Holland 이론)
```

## 🚀 고치고 올리는 방법

- 원본은 `site/`에 있습니다. 저장소 맨 위의 html은 옛 주소용 이동 페이지이니 고치지 마세요.
- `site/`를 고쳐 main에 push해도 새 주소는 바로 바뀌지 않습니다. 아래 명령을 Firebase에 로그인된 곳(예: Firebase 콘솔의 Cloud Shell)에서 실행해야 바뀝니다. 똑심과 키즈가 함께 올라갑니다.

```
curl -sL https://raw.githubusercontent.com/5344-lang/page/main/tools/deploy.sh | sh
```

- `site/`에 새 html을 만들어도 옛 주소에는 이동 페이지가 필요 없습니다. 옛 주소에 없던 페이지이기 때문입니다.

## ✏️ 커스터마이징 메모

- **스토어 개별 상품 링크**: 각 `pages/*.html` 하단 CTA 버튼의 href를 상품별 URL로 교체
  - 현재: `https://smartstore.naver.com/talk_sim_mind` (스토어 홈)
  - 교체: 각 상품 페이지 URL로 변경
- **원장님 사진**: `expert-avatar-wrap` 내 SVG를 `<img src="..." />` 로 교체
- **색상 변경**: `css/style.css` 상단 `:root {}` CSS 변수만 수정하면 전체 색상 변경

## 📦 포함된 패키지 (7종)

| 패키지 | 구성 | 타겟 |
|--------|------|------|
| 종합 성격 | TCI + K-OCEAN | 성인 자기이해 |
| 멘탈 회복 | TCI + RS + SCT | 심리 치유 |
| 대인관계 | KiRi + PAI | 관계 어려움 |
| 청소년 성장 | JTCI + GOLDEN + CST | 청소년 |
| 커플 핏 | TCI×2 + KiRi×2 | 커플 |
| 수험생 케어 | JTCI + MLST-II + RS + CST | 수험생 |
| 부모-자녀 양육 | JTCI + PAI-A + PAT-2 | 양육 |


## 가격·링크 수정
- 관리자 페이지는 없앴습니다. 가격·판매 여부·크몽 링크는 `site/js/links.js` 한 파일만 고치면 됩니다.
- 저장소에 토큰·비밀번호를 올리지 마세요.

## 🧒 키즈 연동
- 메뉴·홈 카드·맞춤 검사 결과·검사 상세·패키지 페이지에서 키즈로 안내합니다.
- 역할 구분: 이 사이트는 아이 기질 + 부모 양육태도(부모 이해), 키즈는 학년별 학습검사·공부법.

## 관리자용 샘플
TCI·JTCI 샘플 PDF는 출판사(마음사랑)가 공개를 금지해 저장소와 사이트에서 뺐습니다. 이 저장소는 공개라서 다시 넣으면 안 됩니다. `site/admin.html`의 버튼이 비공개 구글 드라이브 폴더로 연결됩니다.
