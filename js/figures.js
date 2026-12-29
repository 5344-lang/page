/* 검사마다 무엇을 몇 가지로 재는지 보여 주는 작은 그림 (실제 결과가 아님)
   a = 강조 색, b = 연한 색, 그 밖은 글자 색. 두 사이트가 같은 파일을 씁니다. */
const TEST_FIGURES = (() => {
  const R = (x, y, w, h, c = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${c}"/>`;
  const L = (x1, y1, x2, y2, c = 'ln') => `<path d="M${x1} ${y1}L${x2} ${y2}" class="${c}"/>`;
  const C = (x, y, r, c = '') => `<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
  const pt = (n, i, r) => { const t = -Math.PI / 2 + i * 2 * Math.PI / n; return [80 + r * Math.cos(t), 45 + r * Math.sin(t)].map(v => +v.toFixed(1)); };
  // n각형 그래프
  const radar = v => { const n = v.length, P = f => v.map((x, i) => pt(n, i, f(x)).join(' ')).join('L');
    return `<path d="M${P(() => 38)}Z" class="ln"/><path d="M${P(() => 20)}Z" class="lt"/><path d="M${P(x => x * 38)}Z" class="af"/>` + v.map((x, i) => C(...pt(n, i, x * 38), 2.5, 'a')).join(''); };
  // 가로 막대
  const hbars = (v, hi, gap = 0) => { const s = 84 / (v.length + (gap ? .8 : 0)), h = Math.min(8, s * .58); return v.map((x, i) => { const y = 4 + i * s + (gap && i >= gap ? s * .8 : 0); return R(16, y, 128, h, 'b') + R(16, y, x * 128, h, hi(i) ? 'a' : ''); }).join(''); };
  // 세로 막대, groups = 묶음별 개수
  const cols = (groups, hi) => { const n = groups.reduce((a, b) => a + b, 0), g = 7, w = (140 - g * (groups.length - 1)) / n; let x = 10, k = 0, o = '';
    groups.forEach(c => { for (let i = 0; i < c; i++, k++) { const h = 18 + (k * 37 % 53); o += R(+x.toFixed(1), 80 - h, +(w * .66).toFixed(1), h, hi(k) ? 'a' : ''); x += w; } x += g; });
    return o + L(8, 82, 152, 82); };
  const grid = (c, r, s, hi) => { const p = s + 4, x0 = 80 - (c * p - 4) / 2, y0 = 45 - (r * p - 4) / 2; let o = ''; for (let j = 0; j < r; j++) for (let i = 0; i < c; i++) o += R(x0 + i * p, y0 + j * p, s, s, hi.includes(j * c + i) ? 'a' : 'b'); return o; };
  const gauge = (x, y, r, f) => { const a = Math.PI * (1 - f), q = (t, rr) => `${(x + rr * Math.cos(t)).toFixed(1)} ${(y - rr * Math.sin(t)).toFixed(1)}`; return `<path d="M${q(Math.PI, r)}A${r} ${r} 0 0 1 ${q(0, r)}" class="gb"/><path d="M${q(Math.PI, r)}A${r} ${r} 0 0 1 ${q(a, r)}" class="ga"/>`; };
  const D = {
    tci: () => hbars([.72, .4, .58, .85, .5, .66, .3], i => i > 3, 4),
    kocean: () => radar([.9, .55, .8, .62, .4]),
    golden: () => [.25, .7, .38, .82].map((x, i) => L(28, 14 + i * 20, 132, 14 + i * 20) + L(80, 9 + i * 20, 80, 19 + i * 20) + C(28 + x * 104, 14 + i * 20, 6, 'a')).join('') + ['E I', 'S N', 'T F', 'J P'].map((s, i) => `<text x="12" y="${18 + i * 20}">${s[0]}</text><text x="140" y="${18 + i * 20}">${s[2]}</text>`).join(''),
    rs: () => { const v = [30, 62, 70, 52, 34, 22, 14]; return L(12, 82, 148, 82) + `<path d="M${v.map((y, i) => `${17 + i * 21} ${y}`).join('L')}" class="al"/>` + v.map((y, i) => C(17 + i * 21, y, 4, i === 6 ? 'a' : '')).join(''); },
    kiri: () => { let o = C(80, 45, 39, 'ln') + C(80, 45, 7, 'a'); for (let i = 0; i < 13; i++) { const [x, y] = pt(13, i, 14 + (i * 11 % 24)); o += L(80, 45, x, y, 'lt') + C(x, y, 3.2, i % 4 === 1 ? 'a' : ''); } return o; },
    pai: () => cols([4, 11, 5, 2], k => k === 7 || k === 12),
    cst: () => grid(8, 3, 14, [1, 6, 11, 16, 21]),
    sct: () => [['나는', 38], ['내가 바라는 것은', 92], ['우리 가족은', 68]].map(([s, x], i) => `<text x="10" y="${24 + i * 26}">${s}</text>` + L(x + 4, 26 + i * 26, 150, 26 + i * 26, i === 1 ? 'al' : 'ln')).join(''),
    mlst: () => R(42, 6, 36, 36, 'b') + R(82, 6, 36, 36, 'a') + R(42, 46, 36, 36, 'b') + R(82, 46, 36, 36, 'b') + C(60, 24, 5) + C(60, 64, 5) + C(100, 64, 5) + C(100, 24, 5, 'w'),
    kcmii: () => grid(10, 5, 10, [13, 24, 37]),
    sts: () => radar([.85, .5, .9, .35, .7, .6]),
    pat: () => [.6, .8, -.5, .3, -.7, .55, -.35, -.2].map((x, i) => { const y = 5 + i * 10, w = Math.abs(x) * 66; return R(x > 0 ? 80 : 80 - w, y, w, 6, x > 0 ? '' : 'a'); }).join('') + L(80, 2, 80, 86),
    neo: () => { let o = ''; for (let i = 0; i < 5; i++) for (let j = 0; j < 6; j++) o += R(16 + i * 27, 74 - j * 13, 20, 9, j < [4, 2, 5, 3, 4][i] ? (i === 2 ? 'a' : '') : 'b'); return o; },
    mindfit: () => gauge(30, 56, 20, .7) + gauge(80, 56, 20, .45) + gauge(130, 56, 20, .85),
    cat: () => [.75, .5, .9].map((x, i) => R(16, 10 + i * 26, 128, 14, 'b') + R(16, 10 + i * 26, x * 128, 14, i === 1 ? 'a' : '')).join(''),
    ieej: () => [58, 40, 70, 30].map((h, i) => R(18 + i * 33, 80 - h, 24, h, i === 2 ? 'a' : '')).join('') + L(10, 82, 150, 82),
    // 키즈에서만 쓰는 그림
    esra: () => radar([.8, .6, .45, .9]),
    amt: () => [[.7, .5, .85], [.45, .75, .6]].map((g, k) => g.map((x, i) => { const y = 6 + k * 44 + i * 12; return R(16, y, 128, 7, 'b') + R(16, y, x * 128, 7, k ? 'a' : ''); }).join('')).join(''),
    kbasc: () => cols([3, 3, 2, 5], k => k === 1 || k === 4),
    blct: () => [[60, 36], [34, 66], [52, 50]].map(([p, q], i) => R(22 + i * 42, 80 - p, 14, p) + R(38 + i * 42, 80 - q, 14, q, 'a')).join('') + L(12, 82, 148, 82),
    kicsl: () => grid(8, 3, 14, [3, 9, 14, 20, 23]),
    holland: () => radar([.5, .9, .75, .4, .6, .3]),
    sheet: () => R(52, 4, 56, 80, 'pp') + [16, 26, 36].map(y => L(60, y, 100, y)).join('') + R(60, 46, 26, 7, 'a') + R(60, 58, 38, 7) + R(60, 70, 18, 7),
    group: () => { let o = ''; for (let j = 0; j < 4; j++) { o += C(24, 13 + j * 21, 5); for (let i = 0; i < 4; i++) o += R(42 + i * 28, 7 + j * 21, 22, 12, [5, 8, 14].includes(j * 4 + i) ? 'a' : 'b'); } return o; }
  };
  D.jtci = D.tci;
  return k => D[k] ? `<svg class="fig" viewBox="0 0 160 88" aria-hidden="true" focusable="false">${D[k]()}</svg>` : '';
})();
