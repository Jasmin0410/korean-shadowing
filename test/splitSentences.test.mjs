import assert from 'node:assert/strict';
import { splitSentences } from '../src/lib/splitSentences.js';
import { SAMPLE_ARTICLE } from '../src/lib/storage.js';

const texts = (s) => splitSentences(s).map((x) => x.text);

const cases = [
  ['基本斷句', '저는 학생이에요. 아침에 일어나요!', ['저는 학생이에요.', '아침에 일어나요!']],
  [
    '小數點不斷',
    '값은 4.5달러예요. 3.1운동은 중요해요.',
    ['값은 4.5달러예요.', '3.1운동은 중요해요.'],
  ],
  [
    '引號內不斷、引號後的 하고 留在同一句',
    '"안녕하세요?" 하고 말했어요. 저는 갔어요.',
    ['"안녕하세요?" 하고 말했어요.', '저는 갔어요.'],
  ],
  [
    '直引號與句中引文',
    '그는 "가자. 지금!" 하고 말했다. 우리는 갔다.',
    ['그는 "가자. 지금!" 하고 말했다.', '우리는 갔다.'],
  ],
  ['換行強制斷句', '첫째 줄\n둘째 줄', ['첫째 줄', '둘째 줄']],
  ['清單編號不斷', '1. 첫째\n2. 둘째', ['1. 첫째', '2. 둘째']],
  ['刪節號不斷', '그래요... 정말요?', ['그래요... 정말요?']],
  ['連續標點', '진짜?! 네.', ['진짜?!', '네.']],
  ['空輸入', '  \n \n', []],
  ['Windows 換行', '하나.\r\n둘.', ['하나.', '둘.']],
];

for (const [name, input, expected] of cases) {
  assert.deepEqual(texts(input), expected, name);
}

// 範例文章：預期 12 句，且 4.5 與引號都沒被切壞
// 引號裡有句號，整段引文和後面的 라고 留在同一句（原本靠舊範例文章測的）
assert.deepEqual(texts('저는 "조금 어려워요. 하지만 재미있어요."라고 대답해요. 오후에 공부해요.'), [
  '저는 "조금 어려워요. 하지만 재미있어요."라고 대답해요.',
  '오후에 공부해요.',
]);

const sample = texts(SAMPLE_ARTICLE.body);
assert.equal(sample.length, 8, `範例文章句數：${sample.length}`);
assert.equal(sample[7], '다음에 또 부산에 가고 싶어요!');

console.log(`通過 ${cases.length + 3} 項斷句測試`);
console.log(sample.map((s, i) => `${i + 1}. ${s}`).join('\n'));
