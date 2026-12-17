import assert from 'node:assert/strict';
import { buildPrompt, LEVELS, TYPES } from '../src/lib/articlePrompt.js';
import { parseArticle, stripMarkdown } from '../src/lib/articleText.js';

// ── parseArticle ──
assert.deepEqual(parseArticle('제목: 나의 하루\n\n아침에 일어나요. 밥을 먹어요.'), {
  title: '나의 하루',
  body: '아침에 일어나요. 밥을 먹어요.',
});
assert.deepEqual(parseArticle('**제목:** 주말 계획\n\n친구를 만나요.'), {
  title: '주말 계획',
  body: '친구를 만나요.',
});
assert.deepEqual(parseArticle('# 서울 여행\n\n**경복궁**에 갔어요.\n\n---\n\n재미있었어요.'), {
  title: '서울 여행',
  body: '경복궁에 갔어요.\n\n재미있었어요.',
});
assert.deepEqual(parseArticle('標題：咖啡\n커피를 좋아해요.'), {
  title: '咖啡',
  body: '커피를 좋아해요.',
});
// 沒有標題：整段都是本文
assert.deepEqual(parseArticle('저는 학생이에요.\n학교에 가요.'), {
  title: '',
  body: '저는 학생이에요.\n학교에 가요.',
});
assert.deepEqual(parseArticle('   \n'), { title: '', body: '' });
// 不要誤刪正常內容裡的星號或數字
assert.equal(stripMarkdown('3 * 4 = 12'), '3 * 4 = 12');
assert.equal(stripMarkdown('*강조*해요'), '강조해요');

// ── buildPrompt ──
const p = buildPrompt({ level: 3, type: 'news', topic: '봄철 미세먼지', length: 'short' }, 'zh');
assert.match(p, /TOPIK 3 級（中級）/);
assert.match(p, /新聞：/);
assert.match(p, /봄철 미세먼지/);
assert.match(p, /5–8 句/);
assert.match(p, /書面體/); // 新聞自動用書面體
assert.match(p, /제목: /); // 輸出格式要對得上 parseArticle
assert.match(p, /不要捏造/);

const d = buildPrompt({ type: 'daily', register: 'banmal' }, 'zh');
assert.match(d, /반말/);
assert.match(d, /請自選一個符合類型/);

const c = buildPrompt({ type: 'custom', customType: '料理食譜' }, 'zh');
assert.match(c, /【文章類型】料理食譜/);

// 每個程度、類型都產生得出來
for (const lang of ['en', 'zh'])
  for (const { level } of LEVELS)
    for (const { id } of TYPES) assert.ok(buildPrompt({ level, type: id }, lang).length > 200);

// 英文介面產生英文指令，預設是英文
const e = buildPrompt({ level: 4, type: 'travel', topic: 'Busan', length: 'long' });
assert.match(e, /TOPIK level 4 \(Intermediate\)/);
assert.match(e, /\[Article type\] Travel: /);
assert.match(e, /20–30 sentences/);
assert.match(e, /제목: \(Korean title\)/);
assert.doesNotMatch(e, /[\u4e00-\u9fff]/); // 不能混到中文

console.log('通過文章整理與 AI 指令測試');
