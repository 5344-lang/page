// 구글 애드센스 광고 한 자리. 키즈(/kids/)에는 넣지 않습니다.
// 값이 비어 있으면 사이트에는 아무 변화가 없습니다.
export const ADS = {
  client: 'ca-pub-0542794622304512', // 게시자 번호(ca-pub-...). 넣으면 소유 확인 태그, ads.txt, 개인정보처리방침이 올라갑니다.
  slot: '',   // 심사 통과 뒤 만든 디스플레이 광고 단위 번호. 넣으면 바닥글 위에 광고가 나옵니다.
};

// 관리자 화면에는 광고도 확인 태그도 넣지 않습니다.
const SKIP_PAGE = new Set(['admin.html']);
// 광고를 넣지 않는 화면: 장바구니, 검사 점수를 적는 AI 화면, 개인정보처리방침
const NO_AD = new Set(['pages/cart.html', 'ai.html', 'privacy.html']);

// 애드센스는 도메인 목록 방식의 보안 설정을 지원하지 않아 광고가 있는 화면만 https 전체를 허용합니다.
// https://support.google.com/adsense/answer/16283098
const AD_CSP = "script-src 'self' 'unsafe-inline' 'unsafe-eval' https:; object-src 'none'; base-uri 'self'; form-action 'none'";

const once = (s, from, to, f) => {
  if (s.split(from).length !== 2) throw new Error(`${f}: 광고를 넣을 자리를 한 곳으로 정할 수 없습니다 (${from})`);
  return s.replace(from, () => to);
};

export function checkAds({ client, slot } = ADS) {
  if (client && !/^ca-pub-\d{16}$/.test(client)) throw new Error('client는 ca-pub-와 숫자 16자리여야 합니다');
  if (slot && !/^\d+$/.test(slot)) throw new Error('slot은 숫자여야 합니다');
  if (slot && !client) throw new Error('slot을 쓰려면 client가 필요합니다');
}

export const adsTxt = ({ client } = ADS) => `google.com, ${client.replace('ca-', '')}, DIRECT, f08c47fec0942fa0\n`;

export function addAds(html, f, { client, slot } = ADS) {
  if (!client || SKIP_PAGE.has(f)) return html;
  let s = once(html, '</head>', `  <meta name="google-adsense-account" content="${client}">\n</head>`, f);
  if (f !== 'privacy.html')
    s = once(s, '</nav>\n  </div>\n</footer>', `  <a href="${'../'.repeat(f.split('/').length - 1)}privacy.html">개인정보처리방침</a>\n    </nav>\n  </div>\n</footer>`, f);
  if (!slot || NO_AD.has(f)) return s;
  const csp = s.match(/(<meta http-equiv="Content-Security-Policy" content=")[^"]*(")/);
  if (!csp) throw new Error(`${f}: 보안 설정 태그가 없습니다`);
  s = s.replace(csp[0], () => csp[1] + AD_CSP + csp[2]);
  s = once(s, '</head>', `  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}" crossorigin="anonymous"></script>
  <style>
    .ad-slot { padding: 24px 0 32px; }
    .ad-slot small { display: block; margin-bottom: 8px; font-size: .8rem; color: var(--text-muted); }
    .ad-slot:has(ins[data-ad-status="unfilled"]) { display: none; }
  </style>
</head>`, f);
  return once(s, '<footer class="footer">', `<aside class="ad-slot" aria-label="광고">
  <div class="container">
    <small>광고</small>
    <ins class="adsbygoogle" style="display:block" data-ad-client="${client}" data-ad-slot="${slot}" data-ad-format="auto" data-full-width-responsive="true"></ins>
    <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
  </div>
</aside>

<footer class="footer">`, f);
}
