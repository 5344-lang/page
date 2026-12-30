/* ============================================================
   똑심마인드 — 스토어 링크 설정 파일
   이 파일만 수정하면 사이트 전체 링크가 한 번에 바뀝니다.
   ============================================================ */

// 크몽 상품 (2026-12-30 확인)
const KMONG = {
  single:    'https://kmong.com/gig/766983',  // 성격검사 1종 골라 받기 (TCI, GOLDEN, K-OCEAN)
  character: 'https://kmong.com/gig/769809',  // 성격검사 해석 (TCI, K-OCEAN, GOLDEN, SCT 묶음)
  career:    'https://kmong.com/gig/769886',  // 진로·전공 적성검사 (KCMII-2)
  burnout:   'https://kmong.com/gig/769890',  // 번아웃·직무스트레스 (IEEJ)
  couple:    'https://kmong.com/gig/769883',  // 커플 심리검사 (2인)
  parenting: 'https://kmong.com/gig/769878',  // 아이 기질·부모 양육태도 (PAT-2)
};

// 전체 메뉴의 문의하기, 딱 맞는 상품이 없는 검사가 가는 곳
const CONTACT_URL = KMONG.single;

// 검사 1개만 고를 때
const STORE_LINKS = {
  store: CONTACT_URL,
  tci:    KMONG.single,
  kocean: KMONG.single,
  golden: KMONG.single,
  kcmii:  KMONG.career,
  ieej:   KMONG.burnout,
  sts:    KMONG.parenting,
  pat:    KMONG.parenting,
  // 아래는 크몽에 단품이 없어 문의로 받는 검사
  rs:      CONTACT_URL,
  kiri:    CONTACT_URL,
  pai:     CONTACT_URL,
  cst:     CONTACT_URL,
  sct:     CONTACT_URL,
  mlst:    CONTACT_URL,
  neo:     CONTACT_URL,
  mindfit: CONTACT_URL,
  cat:     CONTACT_URL,
};

// 패키지와 장바구니: 들어 있는 검사를 보고 가장 가까운 상품을 고릅니다. 위에 있는 조건이 먼저예요.
function kmongUrlFor(testKeys) {
  const keys = testKeys.filter(k => k !== 'sct');
  const has  = (...list) => list.some(k => keys.includes(k));
  if (keys.length <= 1)            return STORE_LINKS[keys[0] || 'sct'] || CONTACT_URL;
  if (has('pat', 'sts'))           return KMONG.parenting;
  if (has('ieej'))                 return KMONG.burnout;
  if (has('kcmii', 'mlst', 'cat')) return KMONG.career;
  const forTwo = has('tci', 'golden', 'kiri') && keys.every(k => keys.filter(x => x === k).length === 2);
  if (forTwo)                      return KMONG.couple;
  if (has('tci', 'golden', 'kocean')) return KMONG.character;
  return CONTACT_URL;
}

/* ============================================================
   가격 설정 — active: true = 판매중 / false = 판매중지
   ============================================================ */
const TEST_PRICES = {
  tci    : { price:  23000, active: true },
  kocean : { price:  12000, active: true },
  golden : { price:  26000, active: true },
  rs     : { price:  12000, active: true },
  kiri   : { price:  14000, active: true },
  pai    : { price:  15000, active: true },
  cst    : { price:  14000, active: true },
  sct    : { price:   5000, active: true, free: true },
  mlst   : { price:  14000, active: true },
  kcmii  : { price:  17000, active: true },
  sts    : { price:  12000, active: true },
  pat    : { price:  15000, active: true },
  neo    : { price:  15000, active: true },
  mindfit: { price:  14000, active: true },
  cat    : { price:  12000, active: true },
  ieej   : { price:  15000, active: true },
};

/* ============================================================
   크몽 세트 가격 — 담은 구성이 아래와 똑같으면 이 금액으로 표시합니다.
   (목록에 없는 구성은 할인율로 자동 계산)
   크몽 가격을 바꾸면 여기도 같이 고쳐 주세요. 2026-12-29 크몽 기준
   ============================================================ */
const KMONG_SET_PRICES = [
  { tests: ['ieej', 'rs'],                              price: 26000 },
  { tests: ['ieej', 'rs', 'sct'],                       price: 31000 },
  { tests: ['golden', 'golden'],                        price: 47000 },
  { tests: ['tci', 'tci', 'kiri', 'kiri', 'sct'],       price: 68000 },
  { tests: ['sts', 'pat'],                              price: 24000 },
  { tests: ['tci', 'rs', 'pat'],                        price: 47000 },
  { tests: ['tci', 'golden', 'sct'],                    price: 48000 },
  { tests: ['tci', 'kcmii', 'cst', 'rs', 'sct'],        price: 58000 },
];

// 구성이 크몽 세트와 같으면 금액, 아니면 null
function kmongSetPrice(testKeys) {
  const id  = keys => [...keys].sort().join('+');
  const hit = KMONG_SET_PRICES.find(s => id(s.tests) === id(testKeys));
  return hit ? hit.price : null;
}
