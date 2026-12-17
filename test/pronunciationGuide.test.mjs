import assert from 'node:assert/strict';
import { pronounce } from '../src/lib/pronounce.js';
import { GUIDE } from '../src/lib/pronunciationGuide.js';

// 說明頁標成「網站會自動標註」的例詞，發音要和發音引擎算出來的一樣，
// 免得說明頁和實際標註互相矛盾。
const pron = (s) =>
  pronounce(s)
    .map((w) => w.pron)
    .join('')
    .replace(/\s+/g, ''); // 說明頁的發音照條文寫法，不分詞

const ids = new Set();
let checked = 0;
const fails = [];
for (const sec of GUIDE) {
  assert.ok(!ids.has(sec.id), `重複的 id：${sec.id}`);
  ids.add(sec.id);
  for (const lang of ['en', 'zh']) assert.ok(sec.title[lang], `${sec.id} 缺 ${lang} 標題`);
  for (const b of sec.blocks) {
    for (const lang of ['en', 'zh']) {
      if (b.h) assert.ok(b.h[lang], `${sec.id} 小標題缺 ${lang}`);
      if (b.text) assert.ok(b.text[lang], `${sec.id} 說明缺 ${lang}`);
    }
    for (const [word, expected, en, zh] of b.examples ?? []) {
      assert.ok(en && zh, `${word} 缺意思`);
      if (!b.auto) continue;
      checked++;
      const got = pron(word);
      const want = expected.split('/')[0].replace(/\s+/g, '');
      if (got !== want) fails.push(`${sec.id}：${word} 說明頁 [${want}]，引擎 [${got}]`);
    }
  }
}
assert.deepEqual(fails, [], `\n${fails.join('\n')}`);
console.log(`通過發音說明頁測試（${GUIDE.length} 個規則、${checked} 個自動標註例詞）`);
