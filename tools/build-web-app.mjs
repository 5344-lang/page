// 똑심(page)과 키즈(kids)를 합쳐 새 주소용 파일과 옛 주소용 이동 페이지를 만듭니다.
// 사용법: node tools/build-web-app.mjs <kids 저장소 폴더> <결과 폴더>
//   결과: public/(새 주소에 올릴 것), redirect-page/, redirect-kids/(각 저장소 맨 위에 둘 것)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ADS, addAds, adsTxt, checkAds } from './ads.mjs';

checkAds();

const NEW = 'https://talksimmind.web.app';
const OLD = 'https://5344-lang.github.io';
const pageDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../site');
const [kidsArg, outArg] = process.argv.slice(2);
if (!kidsArg || !outArg) { console.error('사용법: node tools/build-web-app.mjs <kids 폴더> <결과 폴더>'); process.exit(1); }
const kidsDir = path.resolve(kidsArg, 'site'), out = path.resolve(outArg);
if (fs.existsSync(out)) { console.error(`결과 폴더가 이미 있습니다: ${out}`); process.exit(1); }

const SKIP = new Set(['sitemap.xml', ...(ADS.client ? [] : ['privacy.html'])]); // 개인정보처리방침은 광고를 쓸 때만 올립니다
const swap = s => s.replaceAll(`${OLD}/page/`, `${NEW}/`).replaceAll(`${OLD}/kids/`, `${NEW}/kids/`);
const isVerify = f => /^google[0-9a-f]+\.html$/.test(path.basename(f));

function files(dir, rel = '') {
  return fs.readdirSync(path.join(dir, rel), { withFileTypes: true }).flatMap(e => {
    if (!rel && SKIP.has(e.name)) return [];
    const r = path.posix.join(rel, e.name);
    return e.isDirectory() ? files(dir, r) : [r];
  });
}
const write = (f, data) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, data); };
const urlOf = (base, f) => `${NEW}${base}${f === 'index.html' ? '' : f}`;

function site(dir, base) {
  for (const f of files(dir)) {
    const src = path.join(dir, f), dst = path.join(out, 'public', base, f);
    if (!/\.(html|js|css|svg)$/.test(f)) { write(dst, fs.readFileSync(src)); continue; }
    let s = swap(fs.readFileSync(src, 'utf8'));
    // 대표 주소 표시. kids/test.html은 ?t= 값마다 다른 페이지라 넣지 않습니다.
    if (f.endsWith('.html') && !isVerify(f) && !(base === '/kids/' && f === 'test.html') && !s.includes('rel="canonical"'))
      s = s.replace('</head>', `  <link rel="canonical" href="${urlOf(base, f)}">\n</head>`);
    if (base === '/' && f.endsWith('.html') && !isVerify(f)) s = addAds(s, f);
    write(dst, s);
  }
}

const stub = (url, keepQuery) => `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>똑심마인드 새 주소로 이동</title>
<link rel="canonical" href="${url}">
<script>location.replace(${JSON.stringify(url)}${keepQuery ? ' + location.search + location.hash' : ''});</script>
<meta http-equiv="refresh" content="0; url=${url}">
</head>
<body><p>똑심마인드 주소가 바뀌었어요. <a href="${url}">새 주소로 가기</a></p></body>
</html>
`;

function redirects(dir, base, name) {
  const to = path.join(out, name);
  for (const f of files(dir)) {
    if (f.endsWith('.html') && !isVerify(f)) write(path.join(to, f), stub(urlOf(base, f), true));
    // PDF와 공유 이미지는 넘길 수 없어 옛 주소에 그대로 남깁니다.
    else if (isVerify(f) || /\.(pdf|png|svg)$/.test(f)) write(path.join(to, f), fs.readFileSync(path.join(dir, f)));
  }
  write(path.join(to, '404.html'), stub(`${NEW}${base}`, false));
}

site(pageDir, '/');
site(kidsDir, '/kids/');
const locs = [pageDir, kidsDir].flatMap(d => swap(fs.readFileSync(path.join(d, 'sitemap.xml'), 'utf8')).match(/<url>.*?<\/url>/gs));
write(path.join(out, 'public/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locs.join('\n')}\n</urlset>\n`);
write(path.join(out, 'public/robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${NEW}/sitemap.xml\n`);
if (ADS.client) write(path.join(out, 'public/ads.txt'), adsTxt());
redirects(pageDir, '/', 'redirect-page');
redirects(kidsDir, '/kids/', 'redirect-kids');
// 예전에 나간 링크 중 .html 없이 적힌 것(/page/ai)도 열리게 합니다.
const noExt = [[pageDir, '/'], [kidsDir, '/kids/']].flatMap(([d, base]) => files(d)
  .filter(f => f.endsWith('.html') && !isVerify(f) && f !== 'index.html')
  .map(f => ({ source: base + f.replace(/\.html$/, ''), destination: base + f })));
write(path.join(out, 'firebase.json'), JSON.stringify({ hosting: { site: 'talksimmind', public: 'public', ignore: ['firebase.json', '**/.*'], rewrites: noExt,
  headers: [{ source: '**/*.@(html|js|css)', headers: [{ key: 'Cache-Control', value: 'no-cache' }] }] } }, null, 2) + '\n');
console.log(`완료: ${out}`);
