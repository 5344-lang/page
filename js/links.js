/* ============================================================
   똑심마인드 — 스토어 링크 설정 파일
   이 파일만 수정하면 사이트 전체 링크가 한 번에 바뀝니다.
   ============================================================ */

const CONTACT_URL = 'https://kmong.com/gig/766983';

const STORE_LINKS = {
  store: CONTACT_URL,
  tci:    CONTACT_URL,
  kocean: CONTACT_URL,
  golden: CONTACT_URL,
  rs:     CONTACT_URL,
  kiri:   CONTACT_URL,
  pai:    CONTACT_URL,
  cst:    CONTACT_URL,
  sct:    CONTACT_URL,
  mlst:   CONTACT_URL,
  kcmii:  CONTACT_URL,
  sts:     CONTACT_URL,
  pat:     CONTACT_URL,
  neo:     CONTACT_URL,
  mindfit: CONTACT_URL,
  cat:     CONTACT_URL,
  ieej:    CONTACT_URL,
  pkg_personality: CONTACT_URL,
  pkg_mental:      CONTACT_URL,
  pkg_relation:    CONTACT_URL,
  pkg_relation1:   CONTACT_URL,
  pkg_teen:        CONTACT_URL,
  pkg_couple:      CONTACT_URL,
  pkg_exam:        CONTACT_URL,
  pkg_parenting:         CONTACT_URL,
  pkg_parenting_infant:  CONTACT_URL,
  pkg_parenting_elem:    CONTACT_URL,
  pkg_parenting_school:  CONTACT_URL,
  pkg_career:            CONTACT_URL,
  pkg_univ:        CONTACT_URL,
  pkg_burnout:     CONTACT_URL,
  pkg_neo:         CONTACT_URL,
  pkg_deepdive:    CONTACT_URL,
};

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
  { tests: ['ieej', 'rs', 'sct'],                       price: 34000 },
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
