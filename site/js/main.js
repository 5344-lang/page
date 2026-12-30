/* ============================================================
   똑심마인드 공통 스크립트
   ============================================================ */

const STORE_URL = 'https://kmong.com/gig/766983';

/* ─── Mobile Menu ─── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
  document.addEventListener('click', e => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.classList.remove('open');
    }
  });
}

/* ─── Quiz Modal ─── */
const QUIZ = {
  NAMES: { tci:'TCI 기질·성격', kocean:'K-OCEAN 5요인 성격', golden:'GOLDEN 성격유형', rs:'RS 회복탄력성', kiri:'KiRi 대인관계', pai:'PAI 성격평가', cst:'CST 성격강점', sct:'SCT 문장완성', mlst:'MLST-II 학습전략', kcmii:'KCMII-2 전공선택', sts:'STS 6요인 기질', pat:'PAT-2 부모양육태도', neo:'NEO 성격', mindfit:'MindFit 적응역량', cat:'CAT-2 대학적응력', ieej:'IEEJ 직무스트레스' },
  HREF: { tci:'tci', kocean:'kocean', golden:'golden', rs:'rs', kiri:'kiri', pai:'pai', cst:'cst', sct:'sct', mlst:'mlst', kcmii:'kcmii', sts:'sts', pat:'pat', neo:'neo', mindfit:'mindfit', cat:'cat', ieej:'ieej' },

  Q1: [
    { v:'self',    label:'나 자신' },
    { v:'couple',  label:'커플·부부' },
    { v:'child',   label:'우리 아이' },
    { v:'student', label:'학생 (진로·학업)' },
  ],
  Q2: {
    self: { q:'지금 가장 큰 고민은 무엇인가요?', opts:[
      { v:'personality', label:'내 성격과 타고난 기질이 궁금해요' },
      { v:'mind',        label:'마음이 지치고 감정 조절이 힘들어요' },
      { v:'relation',    label:'사람 관계가 자꾸 비슷하게 꼬여요' },
      { v:'work',        label:'직장 스트레스·번아웃이 심해요' },
      { v:'career',      label:'진로·이직 방향을 다시 잡고 싶어요' },
      { v:'univ',        label:'대학 생활 적응이 어려워요' },
    ]},
    couple: { q:'어떤 상황인가요?', opts:[
      { v:'fight',   label:'같은 일로 자주 다퉈요' },
      { v:'marry',   label:'결혼 전에 서로를 알고 싶어요' },
      { v:'check',   label:'지금 관계를 점검하고 싶어요' },
    ]},
    child: { q:'아이가 몇 살인가요?', opts:[
      { v:'infant', label:'0~7세 (영유아)' },
      { v:'school', label:'8~12세 (초등)' },
      { v:'teen',   label:'13~18세 (청소년)' },
    ]},
    student: { q:'무엇이 가장 고민인가요?', opts:[
      { v:'career', label:'대학 전공을 못 정하겠어요 (고등학생)' },
      { v:'study',  label:'공부법·집중력이 고민이에요' },
      { v:'mental', label:'시험 때마다 멘탈이 흔들려요' },
    ]},
  },
  // 경로별 [가볍게, 기본, 깊게] — 문자열: 패키지 키(pkg_) 또는 단품 키, 객체: 맞춤 조합(단품 여러 개로 담김)
  // 깊이가 올라갈수록 같은 고민 안에서 검사가 더해지도록(가격도 올라가도록) 구성
  MAP: {
    'self+personality': ['kocean', 'pkg_personality', 'pkg_neo'],
    'self+mind':        ['rs', 'pkg_mental', { title:'마음 회복 심층 패키지', tests:['tci','rs','pai','sct'], why:'기질(TCI)과 회복탄력성(RS)에 PAI 성격평가를 더해 지금의 정서 상태까지 함께 살핍니다. SCT는 무료로 포함돼요.' }],
    'self+relation':    ['kiri', 'pkg_relation1', { title:'관계 패턴 심층 패키지', tests:['tci','kiri','pai','sct'], why:'타고난 기질(TCI)과 관계 패턴(KiRi)에 PAI를 더해, 관계에서 반복되는 반응의 이유까지 봅니다. SCT는 무료로 포함돼요.' }],
    'self+work':        ['ieej', { title:'번아웃 기본 케어', tests:['ieej','rs'], why:'직무 스트레스(IEEJ)가 얼마나 쌓였는지와 버틸 힘(RS 회복탄력성)이 얼마나 남았는지를 함께 봅니다.' }, 'pkg_burnout'],
    'self+career':      ['cst', { title:'진로 기본 패키지', tests:['cst','tci'], why:'내가 잘 쓰는 강점(CST)과 타고난 기질(TCI)을 함께 보며 나에게 맞는 일하는 방식을 찾습니다.' }, { title:'진로 심층 패키지', tests:['cst','tci','kocean'], why:'강점(CST)과 기질(TCI)에 지금의 성격(K-OCEAN)까지 더해 어떤 일과 환경이 맞는지 살펴봅니다.' }],
    'self+univ':        ['cat', 'pkg_univ', { title:'대학생 적응 심층 패키지', tests:['cat','mindfit','rs','tci'], why:'대학 적응력, 적응 역량, 회복탄력성에 타고난 기질(TCI)까지 더해 어려움의 원인을 함께 봅니다.' }],
    'couple+fight':     [{ title:'커플 기질 비교', tests:['tci','tci'], why:'두 사람이 각자 TCI를 받아 타고난 기질 차이와 부딪히는 지점을 비교합니다.' }, 'pkg_couple', null],
    'couple+marry':     [{ title:'커플 기질 비교', tests:['tci','tci'], why:'두 사람이 각자 TCI를 받아 타고난 기질 차이와 부딪히는 지점을 비교합니다.' }, 'pkg_couple', null],
    'couple+check':     [{ title:'커플 기질 비교', tests:['tci','tci'], why:'두 사람이 각자 TCI를 받아 타고난 기질 차이와 부딪히는 지점을 비교합니다.' }, 'pkg_couple', null],
    'child+infant':     ['sts', 'pkg_parenting_infant', { title:'영유아 가족 기질 패키지', tests:['sts','pat','tci'], why:'아이 기질(STS)과 양육태도(PAT-2)에 부모의 타고난 기질(TCI)까지 더해 아이와 부모의 기질 조합을 봅니다.' }],
    'child+school':     ['tci', 'pkg_parenting_elem', { title:'초등 가족 기질 패키지', tests:['tci','rs','pat','tci'], why:'초등 자녀 패키지에 부모의 TCI까지 더해 아이와 부모의 기질이 어떻게 맞물리는지 봅니다.' }],
    'child+teen':       ['tci', 'pkg_teen', { title:'청소년 + 부모 양육 패키지', tests:['tci','golden','cst','pat'], why:'청소년 성장 패키지에 부모 양육태도(PAT-2)를 더해 아이와 부모 양쪽을 함께 봅니다.' }],
    'student+career':   ['kcmii', 'pkg_career', { title:'진로·멘탈 패키지', tests:['kcmii','tci','cst','rs','sct'], why:'전공 방향, 기질, 강점에 회복탄력성까지 더해 진로와 멘탈을 함께 봅니다. SCT는 무료로 포함돼요.' }],
    'student+study':    ['mlst', { title:'학습 기본 패키지', tests:['mlst','tci'], why:'공부 습관과 전략(MLST-II)에 타고난 기질(TCI)을 더해 나에게 맞는 공부 방식을 찾습니다.' }, 'pkg_exam'],
    'student+mental':   ['rs', { title:'시험 멘탈 기본 패키지', tests:['rs','tci'], why:'회복탄력성(RS)과 기질(TCI)로 시험 때 흔들리는 이유와 버틸 힘을 함께 봅니다.' }, 'pkg_exam'],
  },
  LEVELS: [
    { label:'가볍게', sub:'검사 1개만' },
    { label:'기본',   sub:'검사 2~3개 묶음' },
    { label:'깊게',   sub:'검사를 더해 자세히' },
  ],

  init() {
    document.querySelectorAll('[data-audience]').forEach(b => b.addEventListener('click', () => this.openWith(b.dataset.audience)));
    document.querySelectorAll('[data-quiz-open]').forEach(b => b.addEventListener('click', e => {
      e.preventDefault();
      if (document.getElementById('quizOverlay')) this.open();
      else location.href = (location.pathname.includes('/pages/') ? '../' : '') + 'index.html?quiz=1';
    }));
    const ov = document.getElementById('quizOverlay');
    if (ov && new URLSearchParams(location.search).has('quiz')) this.open();
    document.getElementById('quizClose')?.addEventListener('click', () => this.close());
    ov?.addEventListener('click', e => { if (e.target === ov) this.close(); });
  },
  open()  { this.q1 = this.q2 = null; this.level = 1; this.step1(); document.getElementById('quizOverlay').classList.add('open'); },
  openWith(q1) { this.q1 = q1; this.q2 = null; this.level = 1; this.step2(); document.getElementById('quizOverlay').classList.add('open'); },
  close() { document.getElementById('quizOverlay').classList.remove('open'); },

  progress(n) { return `<div class="quiz-progress">${[0,1,2].map(i => `<span class="${i < n ? 'done' : ''}"></span>`).join('')}</div>`; },
  options(list, fn) {
    return `<div class="quiz-options">${list.map(o => `<button class="quiz-option" data-v="${o.v}">${o.label}${o.sub ? `<small style="display:block;font-weight:400;opacity:.7">${o.sub}</small>` : ''}</button>`).join('')}</div>`;
  },
  render(html, onPick) {
    const body = document.getElementById('quizBody'); body.innerHTML = html;
    body.querySelectorAll('.quiz-option').forEach(b => b.addEventListener('click', () => { b.classList.add('selected'); setTimeout(() => onPick(b.dataset.v), 180); }));
    body.querySelector('[data-back]')?.addEventListener('click', () => this[body.querySelector('[data-back]').dataset.back]());
  },
  back(to) { return `<button type="button" class="quiz-back" data-back="${to}">이전으로</button>`; },

  step1() {
    this.render(this.progress(0) + `<div class="quiz-step active"><h4>누구를 위한 검사인가요?</h4>${this.options(this.Q1)}</div>`,
      v => { this.q1 = v; this.step2(); });
  },
  step2() {
    const q = this.Q2[this.q1];
    this.render(this.progress(1) + `<div class="quiz-step active"><h4>${q.q}</h4>${this.options(q.opts)}${this.back('step1')}</div>`,
      v => { this.q2 = v; this.step3(); });
  },
  avail() { return (this.MAP[`${this.q1}+${this.q2}`] || []).map((k, i) => k ? i : -1).filter(i => i >= 0); },
  step3() {
    const av = this.avail();
    if (av.length === 1) { this.level = av[0]; return this.result(); }
    const opts = av.map(i => ({ v: i, label: this.LEVELS[i].label, sub: this.LEVELS[i].sub }));
    this.render(this.progress(2) + `<div class="quiz-step active"><h4>얼마나 자세히 보고 싶으세요?</h4>${this.options(opts).replace('class="quiz-options"', `class="quiz-options qo-row" style="grid-template-columns:repeat(${opts.length},1fr)"`)}${this.back('step2')}</div>`,
      v => { this.level = +v; this.result(); });
  },

  item(key) {
    const prices = JSON.parse(localStorage.getItem('ttok_live_prices') || 'null') || (typeof TEST_PRICES !== 'undefined' ? TEST_PRICES : {});
    const uniq = keys => [...new Set(keys)].map(k => this.NAMES[k] + (keys.filter(x => x === k).length > 1 ? ' ×' + keys.filter(x => x === k).length : '') + (k === 'sct' ? ' (무료)' : ''));
    if (typeof key === 'object') {
      const { total, discounted, rate } = computePkgPrice(key.tests);
      return { type:'combo', key, title:key.title, tests:uniq(key.tests), why:key.why, total, price:discounted, rate };
    }
    if (key.startsWith('pkg_')) {
      const p = PKG_INFO[key]; const { total, discounted, rate } = computePkgPrice(p.testKeys);
      return { type:'pkg', key, title:p.title.replace(/^[^가-힣A-Za-z]+/, ''), tests:uniq(p.testKeys), why:p.why || '', total, price:discounted, rate };
    }
    const price = prices[key]?.price || 0;
    return { type:'unit', key, title:this.NAMES[key] + ' 검사', tests:[this.NAMES[key]], why:'', total:price, price, rate:0 };
  },
  won(n) { return n.toLocaleString('ko-KR') + '원'; },

  result() {
    const map = this.MAP[`${this.q1}+${this.q2}`];
    const av = this.avail();
    const r = this.item(map[this.level]);
    const tabs = av.length > 1 ? `<div class="qr-tabs">${av.map(i => { const it = this.item(map[i]); return `<button type="button" class="qr-tab${i === this.level ? ' on' : ''}" data-lv="${i}"><b>${this.LEVELS[i].label}</b><span>${this.won(it.price)}</span></button>`; }).join('')}</div>` : '';
    const priceHtml = r.rate > 0
      ? `<span class="qr-old">${this.won(r.total)}</span> <b class="qr-price">${this.won(r.price)}</b> <span class="qr-badge">${Math.round(r.rate * 100)}% 할인</span>`
      : `<b class="qr-price">${this.won(r.price)}</b>`;
    const detail = r.type === 'pkg'
      ? `<button type="button" class="btn btn-outline qr-btn" id="qrDetail">구성 자세히</button>`
      : r.type === 'unit' ? `<a class="btn btn-outline qr-btn" href="pages/${this.HREF[r.key]}.html">검사 자세히</a>` : '';
    this.render(this.progress(3) + `
      <div class="quiz-result show">
        ${tabs}
        <p class="qr-kicker">${this.LEVELS[this.level].label}, ${this.LEVELS[this.level].sub}</p>
        <div class="qr-card">
          <h4 class="qr-title">${r.title}</h4>
          <div class="qr-tests">${r.tests.map(t => `<span>${t}</span>`).join('')}</div>
          ${r.why ? `<p class="qr-why">${r.why}</p>` : ''}
          <div class="qr-pricebox">${priceHtml}</div>
          <p class="qr-note">결과지, 종합 해석 보고서, AI 해석 프롬프트(TCI, JTCI 제외)가 포함된 가격입니다.</p>
          ${(this.q1 === 'child' || `${this.q1}+${this.q2}` === 'student+study') ? '<p class="qr-note" style="margin-top:6px;">공부 습관·학습 방법이 궁금하다면 <a href="https://talksimmind.web.app/kids/" style="color:var(--brown);font-weight:700;">똑심마인드 키즈</a>에서 학년별 학습검사를 확인해 보세요.</p>' : ''}
        </div>
        <div class="qr-actions" style="${detail ? '' : 'grid-template-columns:1fr'}">
          <button type="button" class="btn btn-primary qr-btn" id="qrAdd">장바구니에 담기</button>
          ${detail}
        </div>
        ${this.back('step2')}
      </div>`, () => {});
    const body = document.getElementById('quizBody');
    body.querySelector('#qrAdd').addEventListener('click', () => {
      if (r.type === 'pkg') quickAddCart(r.key, 'pkg');
      else if (r.type === 'unit') quickAddCart(r.key, 'unit');
      else r.key.tests.forEach(k => quickAddCart(k, 'unit'));
      setTimeout(() => { location.href = 'pages/cart.html'; }, 500);
    });
    body.querySelector('#qrDetail')?.addEventListener('click', () => { this.close(); setTimeout(() => openPkgModal(r.key), 120); });
    body.querySelectorAll('.qr-tab').forEach(b => b.addEventListener('click', () => { this.level = +b.dataset.lv; this.result(); }));
  }
};

/* ─── Package Price Calculator ─── */
function charmPrice(n) {
  return Math.floor(n / 1000) * 1000; // 천원 미만 절삭
}

function getDiscount(paidCount, hasTci) {
  let rate = 0;
  if (paidCount >= 4) rate = 0.15;
  else if (paidCount === 3) rate = 0.10;
  else if (paidCount === 2) rate = 0.05;
  if (hasTci && rate > 0) rate -= 0.03; // TCI 포함 시 3%p 덜 할인 (원가 부담)
  return rate;
}

function computePkgPrice(testKeys) {
  const saved  = JSON.parse(localStorage.getItem('ttok_live_prices') || 'null');
  const prices = saved || (typeof TEST_PRICES !== 'undefined' ? TEST_PRICES : {});
  const paidKeys = testKeys.filter(k => k !== 'sct' && !(prices[k]?.free));
  const hasTci   = paidKeys.includes('tci');
  const total    = paidKeys.reduce((sum, k) => sum + (prices[k]?.price || 0), 0);
  const kmong    = typeof kmongSetPrice === 'function' ? kmongSetPrice(testKeys) : null;
  if (kmong !== null) { // 크몽 세트 가격 우선
    return { total: Math.max(total, kmong), discounted: kmong, rate: Math.max(0, 1 - kmong / total) };
  }
  const rate     = getDiscount(paidKeys.length, hasTci);
  const raw      = Math.round(total * (1 - rate));
  return { total, discounted: charmPrice(raw), rate };
}

/* ─── Package Modal Data ─── */
const PKG_INFO = {
  pkg_personality: {
    title: '기질·성격 기본 패키지',
    tags: ['TCI', 'K-OCEAN'],
    testKeys: ['tci', 'kocean'],
    why: 'TCI는 타고난 기질을, K-OCEAN은 지금 드러나는 성격을 잽니다. 두 결과를 나란히 놓고 보면 원래 그런 부분과 살면서 달라진 부분을 구분하기 쉽습니다.',
    steps: [
      { name: 'TCI 기질 및 성격검사', desc: '타고난 기질 4차원과 살면서 만들어진 성격 3차원을 봅니다.' },
      { name: 'K-OCEAN 5요인 성격검사', desc: '지금의 행동 방식을 창의성·충실성·외향성·적응성·안정욕구로 봅니다.' }
    ]
  },
  pkg_mental: {
    title: '마음 회복 패키지',
    tags: ['TCI', 'RS 회복탄력성', 'SCT 무료'],
    testKeys: ['tci', 'rs', 'sct'],
    why: 'TCI로 어떤 상황에서 유독 힘들어지는지 보고, RS로 지금의 회복하는 힘을 확인합니다. SCT에서는 직접 쓴 문장으로 요즘 마음을 살펴봅니다. SCT는 이 패키지에 무료로 들어 있습니다.',
    steps: [
      { name: 'TCI 기질 및 성격검사', desc: '내가 유독 힘들어하는 상황을 기질로 살펴봅니다.' },
      { name: 'RS 회복탄력성검사', desc: '지금 내 회복하는 힘이 어느 정도인지 봅니다.' },
      { name: 'SCT 문장완성검사 (무료 포함)', desc: '빈 문장을 직접 채우며 욕구·감정·갈등을 살펴봅니다.' }
    ]
  },
  pkg_relation: {
    title: '대인관계 패키지',
    tags: ['KiRi', 'PAI / PAI-A'],
    testKeys: ['kiri', 'pai'],
    why: 'KiRi는 관계 패턴과 대인 욕구를, PAI는 성격 전반과 임상적 특성을 봅니다. 비슷한 상황에서 같은 반응이 되풀이되는 이유를 함께 살펴봅니다.',
    steps: [
      { name: 'KiRi 통합적 대인관계검사', desc: '나의 대인관계 패턴과 핵심 욕구를 봅니다.' },
      { name: 'PAI / PAI-A 성격평가 질문지', desc: '성격 전반과 임상적 특성을 측정합니다.' }
    ]
  },
  pkg_teen: {
    title: '청소년 성장 패키지',
    tags: ['JTCI 12-18', 'GOLDEN 청소년', 'CST-A'],
    testKeys: ['tci', 'golden', 'cst'],
    why: 'JTCI로 타고난 기질을, GOLDEN으로 성격 유형을, CST로 대표 강점을 확인합니다. 청소년이 자기 성격을 알아 가고 진로를 생각할 때 알맞은 구성입니다.',
    steps: [
      { name: 'JTCI 12-18 기질검사', desc: '타고난 기질을 4차원으로 봅니다.' },
      { name: 'GOLDEN 골든성격유형검사', desc: '성격 유형과 평소 행동 방식을 봅니다.' },
      { name: 'CST 성격강점검사', desc: '24가지 강점 중 대표 강점을 찾습니다.' }
    ]
  },
  pkg_couple: {
    title: '커플 핏 패키지',
    tags: ['TCI × 2인', 'KiRi × 2인', 'SCT 포함'],
    testKeys: ['tci', 'tci', 'kiri', 'kiri', 'sct'],
    why: '두 사람이 같은 검사를 받고 결과를 비교합니다. TCI로 기질 차이를, KiRi로 각자의 관계 패턴을 보면서 왜 비슷한 일로 부딪히는지 살펴봅니다. SCT 문장완성검사도 함께 들어 있습니다.',
    steps: [
      { name: 'TCI 기질 및 성격검사 × 2인', desc: '두 사람의 기질 차이와 서로 주고받는 방식을 비교합니다.' },
      { name: 'KiRi 대인관계검사 × 2인', desc: '각자의 관계 패턴을 보고 갈등이 어떻게 생기는지 살펴봅니다.' },
      { name: 'SCT 문장완성검사 (포함)', desc: '관계 속 욕구와 감정을 문장으로 살펴봅니다.' }
    ]
  },
  pkg_exam: {
    title: '수험생 케어 패키지',
    tags: ['JTCI 12-18', 'MLST-II', 'RS 회복탄력성', 'CST-A'],
    testKeys: ['tci', 'mlst', 'rs', 'cst'],
    why: '기질(JTCI), 학습 전략(MLST-II), 회복탄력성(RS), 강점(CST)을 함께 봅니다. 나에게 맞는 공부 방식과 시험 스트레스를 견디는 힘을 확인하는 구성입니다.',
    steps: [
      { name: 'JTCI 12-18 기질검사', desc: '기질에 맞는 공부 방식과 스트레스에 약한 부분을 봅니다.' },
      { name: 'MLST-II 학습전략검사', desc: '동기·인지·행동·정서 4대 학습 전략을 봅니다.' },
      { name: 'RS 회복탄력성검사', desc: '시험 스트레스에 버티는 심리적 회복 능력을 측정합니다.' },
      { name: 'CST 성격강점검사', desc: '공부에 쓸 수 있는 내 강점을 찾습니다.' }
    ]
  },
  pkg_parenting_infant: {
    title: '영유아 자녀 이해 패키지',
    tags: ['STS', 'PAT-2'],
    testKeys: ['sts', 'pat'],
    why: '0~7세 미취학 자녀를 위한 패키지입니다. STS로 아이의 타고난 기질을 6가지 요인과 동물 유형으로 보고, PAT-2로 부모의 양육 방식을 확인합니다. 두 결과를 비교하면 아이 기질과 양육 방식이 어디서 어긋나는지 볼 수 있습니다.',
    steps: [
      { name: 'STS 6요인 기질검사 (미취학 아동용)', desc: '12~72개월 자녀의 타고난 기질을 6요인(활동성·조심성·긍정정서·부정정서·사회적 민감성·의도적 조절)과 동물 유형으로 봅니다.' },
      { name: 'PAT-2 부모양육태도검사', desc: '부모의 양육 방식(지지표현·합리적 설명·성취압력·간섭·처벌·감독·과잉기대·비일관성)을 점검하고 아이의 기질에 맞는 양육 방향을 찾습니다.' }
    ]
  },
  pkg_parenting_elem: {
    title: '초등 자녀 이해 패키지',
    tags: ['JTCI', 'RS', 'PAT-2'],
    testKeys: ['tci', 'rs', 'pat'],
    why: '8~12세 자녀의 기질(JTCI)과 어려움을 이겨내는 힘(RS)을 보고, PAT-2로 부모의 양육 방식을 확인합니다. 아이와 부딪히는 이유를 기질 차이로 살펴볼 수 있습니다.',
    steps: [
      { name: 'JTCI 기질검사 (초등)', desc: '아이의 기질을 7차원으로 봅니다.' },
      { name: 'RS 회복탄력성검사 (아동·청소년용)', desc: '속상한 일을 겪었을 때 다시 일어서는 힘을 7가지 요인으로 살펴봅니다.' },
      { name: 'PAT-2 부모양육태도검사', desc: '부모의 양육 방식을 확인합니다.' }
    ]
  },
  pkg_parenting_school: {
    title: '중·고등 자녀 이해 패키지',
    tags: ['JTCI', 'PAI-A', 'PAT-2'],
    testKeys: ['tci', 'pai', 'pat'],
    why: '중·고등학생 자녀의 기질(JTCI)과 성격 전반(PAI-A)을 보고, PAT-2로 부모의 양육 방식을 확인합니다. 아이와 부딪히는 이유를 기질 차이로 살펴볼 수 있습니다.',
    steps: [
      { name: 'JTCI 기질검사 (중·고등)', desc: '청소년의 기질을 7차원으로 봅니다.' },
      { name: 'PAI-A 성격평가', desc: '자녀의 성격 전반과 심리적 특성을 측정합니다.' },
      { name: 'PAT-2 부모양육태도검사', desc: '부모의 양육 방식을 확인합니다.' }
    ]
  },
  pkg_career: {
    title: '진로·전공 설계 패키지',
    tags: ['KCMII-2', 'CST', 'TCI'],
    testKeys: ['kcmii', 'cst', 'tci'],
    why: 'KCMII-2로 활동·직업·전공교과 선호도를, CST로 대표 강점을, TCI로 기질에 맞는 일하는 방식을 봅니다. 흥미와 강점, 기질을 함께 놓고 전공과 진로를 고르는 구성입니다.',
    steps: [
      { name: 'KCMII-2 전공선택검사', desc: '활동·직업·전공교과 3가지 선호도로 흥미·적성에 맞는 전공과 직업을 찾습니다.' },
      { name: 'CST 성격강점검사', desc: '24가지 강점 중 상위 강점을 찾아 진로와 이어 봅니다.' },
      { name: 'TCI 기질 및 성격검사', desc: '타고난 기질에 맞는 직업 환경과 일의 스타일을 이해합니다.' }
    ]
  },
  pkg_work: {
    title: '직장인 성장 패키지',
    tags: ['TCI', 'K-OCEAN', 'KiRi'],
    testKeys: ['tci', 'kocean', 'kiri'],
    why: 'TCI로 직장에서 되풀이되는 반응의 기질적인 이유를, K-OCEAN으로 지금의 행동 방식을, KiRi로 대인관계 패턴을 봅니다.',
    steps: [
      { name: 'TCI 기질 및 성격검사', desc: '직장에서 반복되는 행동·감정 패턴을 기질로 살펴봅니다.' },
      { name: 'K-OCEAN 5요인 성격검사', desc: '지금의 업무 방식을 충실성·외향성·적응성 등으로 봅니다.' },
      { name: 'KiRi 통합적 대인관계검사', desc: '직장 내 관계 패턴과 갈등의 핵심 욕구를 봅니다.' }
    ]
  },
  pkg_neo: {
    title: '심층 성격 탐색 패키지',
    tags: ['TCI', 'NEO 네오'],
    testKeys: ['tci', 'neo'],
    why: 'TCI는 타고난 기질을, NEO는 지금의 성격 특성을 5요인과 30하위요인으로 잽니다. 성격을 가장 자세히 보고 싶을 때 고르는 구성입니다.',
    steps: [
      { name: 'TCI 기질 및 성격검사', desc: '타고난 기질 4차원과 살면서 만들어진 성격 3차원을 봅니다.' },
      { name: 'NEO 네오 성격검사', desc: '신경질·외향성·개방성·우호성·성실성 5요인을 각 6개 하위요인으로 세분화해 30개 지표로 봅니다.' }
    ]
  },
  pkg_univ: {
    title: '대학생 적응 패키지',
    tags: ['CAT-2', 'MindFit', 'RS 회복탄력성'],
    testKeys: ['cat', 'mindfit', 'rs'],
    why: 'CAT-2로 대학 적응 수준과 중도탈락 위험도를, MindFit으로 심리적 자원과 스트레스 원인을, RS로 회복하는 힘을 봅니다. 대학 생활 전반의 마음 상태를 함께 확인합니다.',
    steps: [
      { name: 'CAT-2 대학적응력검사 2판', desc: '학업적·심리적·사회적·기관적 측면에서 대학 적응 수준과 중도탈락 위험을 진단합니다.' },
      { name: 'MindFit 마인드핏 적응역량검사', desc: '적응지수·적응역량·스트레스 3개 영역으로 심리적 자원과 취약점을 파악합니다.' },
      { name: 'RS 회복탄력성검사', desc: '7가지 요인으로 심리적 회복 능력을 측정하고 강화 방법을 찾습니다.' }
    ]
  },
  pkg_burnout: {
    title: '직장인 번아웃 케어 패키지',
    tags: ['IEEJ', 'TCI', 'RS 회복탄력성'],
    testKeys: ['ieej', 'tci', 'rs'],
    why: 'IEEJ로 감정노동과 번아웃이 어느 정도인지 보고, TCI로 어떤 스트레스에 약한지, RS로 회복하는 힘이 얼마나 되는지 확인합니다.',
    steps: [
      { name: 'IEEJ 통합직무스트레스검사', desc: '감정노동·일의 의미 소실·업무 능력 저하·자기 불신 4개 척도로 번아웃 수준을 봅니다.' },
      { name: 'TCI 기질 및 성격검사', desc: '기질적으로 어떤 직무 스트레스에 약한지 봅니다.' },
      { name: 'RS 회복탄력성검사', desc: '7가지 요인으로 번아웃 회복 가능성과 강화 방법을 찾습니다.' }
    ]
  },
  pkg_deepdive: {
    title: '심층 성격 분석 패키지',
    tags: ['TCI', 'PAI'],
    testKeys: ['tci', 'pai'],
    why: 'TCI로 타고난 기질과 성격을 보고, PAI로 성격 전반과 임상적 특성을 22개 척도로 확인합니다. 성격과 함께 지금의 심리적 어려움까지 보고 싶을 때 알맞습니다.',
    steps: [
      { name: 'TCI 기질 및 성격검사', desc: '타고난 기질 4차원과 살면서 만들어진 성격 3차원을 봅니다.' },
      { name: 'PAI 성격평가 질문지', desc: '성격 전반·임상적 특성·치료 고려 변인까지 22개 척도로 측정합니다.' }
    ]
  },
  pkg_relation1: {
    title: '관계 패턴 분석 패키지',
    tags: ['TCI', 'KiRi'],
    testKeys: ['tci', 'kiri'],
    why: 'TCI로 관계에서 되풀이되는 기질적인 반응을 보고, KiRi로 관계 욕구와 갈등 구조를 13개 척도로 확인합니다. 혼자 받아도 되는 구성입니다.',
    steps: [
      { name: 'TCI 기질 및 성격검사', desc: '대인관계에 영향을 주는 기질적 특성과 성격 구조를 분석합니다.' },
      { name: 'KiRi 통합적 대인관계검사', desc: '나의 대인관계 패턴과 핵심 욕구를 13개 척도로 봅니다.' }
    ]
  }
};

/* ─── Package Modal Logic ─── */
const pkgOverlay = document.getElementById('pkgModalOverlay');

function openPkgModal(key) {
  const d = PKG_INFO[key];
  if (!d || !pkgOverlay) return;

  document.getElementById('pkgMTitle').textContent = d.title;
  document.getElementById('pkgMTags').innerHTML    = d.tags.map(t => `<span class="tag">${t}</span>`).join('');
  document.getElementById('pkgMWhy').textContent   = d.why;
  document.getElementById('pkgMSteps').innerHTML   = d.steps.map((s, i) => `
    <div class="pkg-step">
      <div class="pkg-step-content">
        <h5>${s.name}</h5>
        <p>${s.desc}</p>
      </div>
    </div>`).join('');

  const pkgUrl = typeof kmongUrlFor === 'function' ? kmongUrlFor(d.testKeys) : STORE_URL;
  const actions = document.getElementById('pkgMActions');

  // 담기 + 바로 문의
  if (actions) {
    actions.innerHTML = '';
    const addBtn = document.createElement('button');
    addBtn.className = 'btn btn-green';
    addBtn.textContent = '장바구니에 담기';
    addBtn.onclick = () => { quickAddCart(key, 'pkg'); closePkgModal(); };
    actions.append(addBtn);
    const copyBtn = document.createElement('button');
    copyBtn.id = 'pkgMCopyBtn';
    copyBtn.className = 'btn-copy-inquiry';
    copyBtn.textContent = '복사하고 크몽에서 문의';
    copyBtn.onclick = () => {
      const msg = `${d.title} 문의드립니다.`;
      const openStore = () => window.open(pkgUrl, '_blank');
      const afterCopy = () => {
        copyBtn.textContent = '복사했어요. 크몽으로 이동합니다';
        copyBtn.classList.add('copied');
        setTimeout(openStore, 800);
      };
      if (navigator.clipboard) {
        navigator.clipboard.writeText(msg).then(afterCopy).catch(() => {
          const ta = document.createElement('textarea');
          ta.value = msg; document.body.appendChild(ta);
          ta.select(); document.execCommand('copy'); ta.remove();
          afterCopy();
        });
      } else {
        const ta = document.createElement('textarea');
        ta.value = msg; document.body.appendChild(ta);
        ta.select(); document.execCommand('copy'); ta.remove();
        afterCopy();
      }
    };
    actions.append(copyBtn);
  }

  const priceEl = document.getElementById('pkgMPrice');
  if (priceEl && d.testKeys) {
    const { total, discounted, rate } = computePkgPrice(d.testKeys);
    if (total > 0) {
      priceEl.style.display = 'flex';
      const pct = Math.round(rate * 100);
      priceEl.innerHTML =
        `<span class="pkg-price-original">${total.toLocaleString('ko-KR')}원</span>` +
        `<span class="pkg-price-discount">${discounted.toLocaleString('ko-KR')}원</span>` +
        `<span class="pkg-price-badge">패키지 ${pct}% 할인</span>`;
    }
  }

  pkgOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closePkgModal() {
  if (pkgOverlay) pkgOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

/* ─── Quick Cart Add ─── */
function quickAddCart(key, type) {
  const storageKey = type === 'pkg' ? 'ttok_quick_cart_pkg' : 'ttok_quick_cart';
  const cart = JSON.parse(localStorage.getItem(storageKey) || '{}');
  cart[key] = (cart[key] || 0) + 1;
  localStorage.setItem(storageKey, JSON.stringify(cart));

  // Toast
  let toast = document.getElementById('cart-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'cart-toast';
    document.body.appendChild(toast);
  }
  const cartUrl = /\/pages\//.test(location.pathname) ? 'cart.html' : 'pages/cart.html';
  toast.innerHTML = `담았어요 <a href="${cartUrl}">장바구니 보기</a>`;
  toast.style.pointerEvents = 'auto';
  toast.style.opacity = '1';
  toast.style.transform = 'translateX(-50%) translateY(0)';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.pointerEvents = 'none';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
  }, 4000);
}

/* ─── Inject Quick-Cart Buttons into test/package cards ─── */
function injectCartButtons() {
  // 검사 카드 (tests.html의 .test-card)
  document.querySelectorAll('.test-card').forEach(card => {
    if (card.querySelector('.btn-quick-cart')) return;
    const link = card.querySelector('a.tc-link');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    const key = href.replace(/^.*\//, '').replace('.html', '');
    if (typeof TEST_PRICES === 'undefined' || !TEST_PRICES[key]) return;
    const btn = document.createElement('button');
    btn.className = 'btn-quick-cart';
    btn.textContent = '담기';
    btn.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); quickAddCart(key, 'test'); });
    card.appendChild(btn);
  });

  // 패키지 표 (packages.html)
  document.querySelectorAll('[data-add-pkg]').forEach(btn =>
    btn.addEventListener('click', () => quickAddCart(btn.dataset.addPkg, 'pkg')));
}

/* 결과지 장수: 화면에 걸어 둔 샘플 PDF에서 직접 센 것 (2026-12-29) */
const RESULT_PAGES = {
  tci: '결과지 2쪽과 보고서 6~7쪽', kocean: '결과지 9~12쪽', golden: '결과지 21쪽', rs: '결과지 9쪽', kiri: '결과지 10쪽',
  pai: '결과지 12쪽', cst: '결과지 8~9쪽', sct: '결과지 5~6쪽', mlst: '결과지 7쪽', kcmii: '결과지 21쪽', sts: '결과지 14~15쪽',
  pat: '결과지 7~8쪽', neo: '결과지 6쪽', mindfit: '결과지 4쪽', cat: '간략형 1쪽, 상세형 11쪽', ieej: '결과지 9쪽'
};
const pkgFigures = keys => [...new Set(keys)].map(k => `<span class="fig-box">${TEST_FIGURES(k)}</span>`).join('');

/* ─── 카드에 그림과 가격 넣기 (전체 검사, 패키지) ─── */
function renderListPrices() {
  const won = n => n.toLocaleString('ko-KR') + '원';
  if (typeof TEST_FIGURES !== 'undefined') {
    document.querySelectorAll('[data-fig]').forEach(el => { el.innerHTML = TEST_FIGURES(el.dataset.fig); });
    document.querySelectorAll('[data-figs]').forEach(el => { el.innerHTML = pkgFigures(PKG_INFO[el.dataset.figs].testKeys); });
  }
  document.querySelectorAll('[data-pages]').forEach(el => { const p = RESULT_PAGES[el.dataset.pages]; if (p) el.textContent = p; });
  document.querySelectorAll('[data-price-of]').forEach(el => {
    const t = TEST_PRICES[el.dataset.priceOf];
    if (t) el.innerHTML = won(t.price) + (t.free ? '<small>리뷰 약속 시 무료</small>' : '');
  });
  document.querySelectorAll('[data-pkg-price]').forEach(el => {
    const { total, discounted, rate } = computePkgPrice(PKG_INFO[el.dataset.pkgPrice].testKeys);
    const pct = Math.round(rate * 100);
    el.innerHTML = (pct > 0 ? `<span class="hp-old">${won(total)}</span>` : '') + `<b class="hp-price">${won(discounted)}</b>` + (pct > 0 ? `<span class="hp-badge">${pct}% 할인</span>` : '');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  QUIZ.init();
  applyStoreLinks();

  applyPrices();

  /* package card clicks */
  document.querySelectorAll('[data-pkg]').forEach(el =>
    el.addEventListener('click', () => openPkgModal(el.dataset.pkg))
  );

  const pkgClose = document.getElementById('pkgModalClose');
  if (pkgClose)   pkgClose.addEventListener('click', closePkgModal);
  if (pkgOverlay) pkgOverlay.addEventListener('click', e => { if (e.target === pkgOverlay) closePkgModal(); });

  injectCartButtons();
  renderListPrices();
});

/* ─── Store / Contact Link Injector ─── */
function applyStoreLinks() {
  if (typeof STORE_LINKS === 'undefined') return;

  // 특정 키의 URL — 없거나 비어 있으면 CONTACT_URL(기본 페이지)로 fallback
  function resolveUrl(key) {
    const url = STORE_LINKS[key];
    return (url && url.trim()) ? url : (CONTACT_URL || STORE_LINKS.store);
  }

  // 검사 소개 페이지의 문의하기는 그 검사가 있는 상품으로
  const page = location.pathname.split('/').pop().replace('.html', '') || 'index';

  // 1. [data-store] 속성 링크 일괄 적용
  document.querySelectorAll('[data-store]').forEach(el => {
    const url = resolveUrl(el.dataset.store === 'store' && STORE_LINKS[page] ? page : el.dataset.store);
    if (el.tagName === 'A') {
      el.href = url;
    } else {
      el.style.cursor = 'pointer';
      el.onclick = () => window.open(url, '_blank');
    }
  });

  // 2. .btn-store → 현재 파일명으로 자동 감지하여 링크 적용
  document.querySelectorAll('.btn-store').forEach(el => { el.href = resolveUrl(page); });
}

/* ─── Price Injector ─── */
function applyPrices() {
  const page = location.pathname.split('/').pop().replace('.html', '');

  // localStorage 저장값 우선, 없으면 links.js 기본값 사용
  const lsSaved = JSON.parse(localStorage.getItem('ttok_live_prices') || 'null');
  const prices  = lsSaved || (typeof TEST_PRICES !== 'undefined' ? TEST_PRICES : {});

  const info = prices[page];
  if (!info) return;

  // 판매중지 처리
  if (!info.active) {
    document.querySelectorAll('.btn-store').forEach(btn => {
      btn.style.pointerEvents = 'none';
      btn.style.opacity = '.45';
      btn.textContent = '판매 중지';
    });
    const hero = document.querySelector('.test-hero');
    if (hero) {
      const bar = document.createElement('div');
      bar.style.cssText = 'background:#d44;color:#fff;text-align:center;padding:10px 16px;font-weight:700;font-size:.9rem;';
      bar.textContent = '지금은 판매하지 않는 검사입니다.';
      hero.prepend(bar);
    }
    return;
  }

  // 가격 표시 — 히어로 내 .test-spec-grid 바로 아래 삽입
  const specGrid = document.querySelector('.test-spec-grid');
  if (!specGrid || document.querySelector('.price-hero-badge')) return;

  // 가격, 받는 것, 담기를 이 상자 한곳에서만 안내합니다
  const get = {
    tci: '결과지 2쪽, 해석상담보고서 6~7쪽', cat: '결과지(간략형 1쪽 또는 상세형 11쪽), AI 해석 프롬프트',
    mlst: `${RESULT_PAGES.mlst}, 공부법용 AI 프롬프트`, kcmii: `${RESULT_PAGES.kcmii}, 전공 탐색용 AI 프롬프트`,
    sts: `${RESULT_PAGES.sts}(동물 유형 설명, 양육 코칭 포함), AI 해석 프롬프트`
  }[page] || `${RESULT_PAGES[page] || '결과지'}, AI 해석 프롬프트`;
  const kids = {
    tci: '아이의 공부 습관까지 보고 싶다면', rs: '아이의 학습 검사도 함께 보고 싶다면', sts: '아이의 공부 습관까지 보고 싶다면',
    pat: '아이의 공부 습관까지 보고 싶다면', mlst: '초등~고등학생 학년별 패키지는', sct: '초등 3학년 이상 아이의 학습 검사와 함께 받으려면'
  }[page];
  const review = page === 'sct' ? '다른 검사와 함께 받고 리뷰를 약속하시면 무료예요.' : '리뷰를 약속하시면 SCT 문장완성검사도 무료로 드려요.';
  const badge = document.createElement('div');
  badge.className = 'price-hero-badge';
  badge.innerHTML =
    `<div class="ph-info"><span class="ph-amount">${info.price.toLocaleString('ko-KR')}원</span><span class="ph-note">1인 기준${page === 'sts' ? ', 영아부터 성인까지 같은 가격' : ''}</span>` +
    `<p>PDF로 받는 것: ${get}. ${review}</p>` +
    (kids ? `<p>${kids} <a href="https://talksimmind.web.app/kids/" class="text-link">똑심마인드 키즈</a></p>` : '') + `</div>` +
    `<button type="button" class="btn btn-green ph-add">장바구니에 담기</button>`;
  badge.querySelector('.ph-add').addEventListener('click', () => quickAddCart(page, 'test'));
  specGrid.after(badge);
}

/* ─── Smooth Anchor Scroll ─── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});


/* ─── 홈: 인기 패키지 (가격은 PKG_INFO·links.js 값으로 계산) ─── */
function renderHomePkgs() {
  const grid = document.getElementById('homePkgGrid');
  if (!grid || typeof PKG_INFO === 'undefined') return;
  const WHO = {
    pkg_personality: '심리검사가 처음인 분', pkg_mental: '요즘 마음이 지친 분',
    pkg_couple: '같은 이유로 자꾸 다투는 커플', pkg_parenting_elem: '초등 자녀를 이해하고 싶은 부모'
  };
  const KEYS = Object.keys(WHO);
  const won = n => n.toLocaleString('ko-KR') + '원';
  grid.innerHTML = KEYS.filter(k => PKG_INFO[k]).map(k => {
    const p = PKG_INFO[k], { total, discounted, rate } = computePkgPrice(p.testKeys);
    const title = p.title.replace(/^[^가-힣A-Za-z]+/, '');
    const price = total > discounted
      ? `<span class="hp-old">${won(total)}</span><b class="hp-price">${won(discounted)}</b><span class="hp-badge">${Math.round(rate * 100)}% 할인</span>`
      : `<b class="hp-price">${won(discounted)}</b>`;
    const tags = (p.tags || []).map(t => `<span class="tag">${t}</span>`).join('');
    return `<button type="button" class="home-pkg" data-pkg="${k}">
      <span class="pkg-figs">${typeof TEST_FIGURES !== 'undefined' ? pkgFigures(p.testKeys) : ''}</span>
      <b class="hp-title">${WHO[k]}</b>
      <span class="hp-name">${title}</span>
      <span class="hp-tags">${tags}</span>
      <span class="hp-priceline">${price}</span>
      <span class="hp-more">구성 보기</span></button>`;
  }).join('');
  grid.querySelectorAll('.home-pkg').forEach(b => b.addEventListener('click', () => openPkgModal(b.dataset.pkg)));
}
document.addEventListener('DOMContentLoaded', renderHomePkgs);
if (document.readyState !== 'loading') renderHomePkgs();
