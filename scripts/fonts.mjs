// 產生 src/fonts.css：只留網站用得到的字型切片，縮小打包大小。
//
// fontsource 把每套字型依字元切成 100 多個小檔，原本全部都會被打包（約 14 MB）。
// 這個腳本只留：
//   - 含韓文字母（Hangul）的切片：文章內容可能出現任何韓文字
//   - 拉丁字母切片：英文介面、數字、標點
// 並把漢字從 unicode-range 拿掉，中文介面一律用系統的繁體中文字型（PingFang TC、微軟正黑體等），
// 不會出現韓式字形的漢字。韓文文章裡偶爾出現的漢字也會改用系統字型。
//
// 字型更新後執行：npm run fonts
import { readFileSync, writeFileSync } from 'node:fs';

const FONTS = [
  // 內文：可變字重（400～700 都會用到）
  { pkg: '@fontsource-variable/noto-sans-kr', css: 'index.css' },
  // 標題：只用粗體，靜態 700 比可變字重小將近一半
  { pkg: '@fontsource/noto-serif-kr', css: '700.css' },
];

const HANGUL = [
  [0x1100, 0x11ff],
  [0x3130, 0x318f],
  [0xa960, 0xa97f],
  [0xac00, 0xd7a3],
  [0xd7b0, 0xd7ff],
];
// 漢字（含相容漢字、擴充區）：交給系統字型
const HAN = [
  [0x2e80, 0x2fdf],
  [0x3400, 0x4dbf],
  [0x4e00, 0x9fff],
  [0xf900, 0xfaff],
  [0x20000, 0x3ffff],
];

const parseRange = (s) =>
  s.split(',').map((part) => {
    const p = part.trim().slice(2);
    if (p.includes('?'))
      return [parseInt(p.replace(/\?/g, '0'), 16), parseInt(p.replace(/\?/g, 'f'), 16)];
    const [a, b = a] = p.split('-');
    return [parseInt(a, 16), parseInt(b, 16)];
  });

const overlaps = (ranges, blocks) =>
  ranges.some(([a, b]) => blocks.some(([lo, hi]) => a <= hi && b >= lo));

// 從 [a, b] 拿掉所有 blocks 的部分
function subtract(ranges, blocks) {
  let out = ranges;
  for (const [lo, hi] of blocks) {
    out = out.flatMap(([a, b]) => {
      if (b < lo || a > hi) return [[a, b]];
      const parts = [];
      if (a < lo) parts.push([a, lo - 1]);
      if (b > hi) parts.push([hi + 1, b]);
      return parts;
    });
  }
  return out;
}

const fmt = ([a, b]) => (a === b ? `U+${a.toString(16)}` : `U+${a.toString(16)}-${b.toString(16)}`);

let out = `/* 由 scripts/fonts.mjs 產生，請不要手動修改。字型更新後執行 npm run fonts。 */\n`;
const summary = [];
for (const { pkg, css } of FONTS) {
  const src = readFileSync(`node_modules/${pkg}/${css}`, 'utf8');
  let kept = 0;
  let total = 0;
  for (const m of src.matchAll(/@font-face\s*{[^}]*}/g)) {
    const block = m[0];
    total++;
    const file = block.match(/url\(\.\/files\/([^)]+)\)/)[1];
    const ranges = parseRange(block.match(/unicode-range:\s*([^;]+);/)[1]);
    const isLatin = /-latin-/.test(file);
    if (!isLatin && !overlaps(ranges, HANGUL)) continue;
    const rest = subtract(ranges, HAN);
    if (rest.length === 0) continue;
    kept++;
    out +=
      '\n' +
      block
        .replace(/url\(\.\/files\//, `url(../node_modules/${pkg}/files/`)
        .replace(/unicode-range:\s*[^;]+;/, `unicode-range: ${rest.map(fmt).join(',')};`) +
      '\n';
  }
  summary.push(`${pkg}: ${kept}/${total}`);
}
writeFileSync('src/fonts.css', out);
console.log(`已產生 src/fonts.css（保留的切片：${summary.join('，')}）`);
