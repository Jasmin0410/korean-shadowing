// 韓文文章斷句。規則：
// 1. 換行一定斷句（使用者可用換行強制拆句）。
// 2. . ! ? 。！？ 之後斷句。
// 3. 引號（“ ” 「 」 『 』 或成對的 "）內的句號不斷句，整段引文與後面的「라고／하고」留在同一句。
// 4. 數字中間的小數點（3.1운동、4.5달러）、清單編號（1. 첫째）、刪節號（...）不斷句。

const SPLITTERS = new Set(['.', '!', '?', '。', '！', '？']);
const OPENERS = new Set(['“', '‘', '「', '『', '《']);
const CLOSERS = new Set(['”', '’', '」', '』', '》']);
const TRAILING = new Set([')', ']', '）', '］', '”', '’', '」', '』', '》']);

const isDigit = (c) => c !== undefined && c >= '0' && c <= '9';

export function splitSentences(text) {
  const out = [];
  const push = (raw) => {
    const t = raw.replace(/\s+/g, ' ').trim();
    if (t) out.push({ id: out.length, text: t });
  };

  const paragraphs = String(text ?? '')
    .replace(/\r\n?/g, '\n')
    .split('\n');

  for (const para of paragraphs) {
    const chars = Array.from(para.trim());
    if (chars.length === 0) continue;

    let buf = '';
    let depth = 0;
    let straightOpen = false;

    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      buf += ch;

      if (OPENERS.has(ch)) depth++;
      else if (CLOSERS.has(ch)) depth = Math.max(0, depth - 1);
      else if (ch === '"') straightOpen = !straightOpen;

      if (!SPLITTERS.has(ch)) continue;
      if (depth > 0 || straightOpen) continue;

      if (ch === '.') {
        const prev = chars[i - 1];
        const next = chars[i + 1];
        if (isDigit(prev) && isDigit(next)) continue; // 3.1, 4.5
        if (prev === '.' || next === '.') continue; // 刪節號
        if (/^\d+\.$/.test(buf.trim())) continue; // 1. 2. 清單編號
      }

      // 吞掉連續的標點與收尾括號／引號，例如 "?!" 或 ".)"
      while (i + 1 < chars.length && (SPLITTERS.has(chars[i + 1]) || TRAILING.has(chars[i + 1]))) {
        buf += chars[++i];
      }
      push(buf);
      buf = '';
    }
    push(buf);
  }
  return out;
}
