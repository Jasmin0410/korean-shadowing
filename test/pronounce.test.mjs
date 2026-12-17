import assert from 'node:assert/strict';
import { pronounce } from '../src/lib/pronounce.js';

const pron = (s) =>
  pronounce(s)
    .map((w) => w.pron)
    .join('');
const rules = (s) => [...new Set(pronounce(s).flatMap((w) => w.changes.map((c) => c.rule)))];

// [原文, 標準發音]
const cases = [
  ['먹어요', '머거요'],
  ['한국어', '한구거'],
  ['합니다', '함니다'],
  ['감사합니다', '감사함니다'],
  ['학교', '학꾜'],
  ['좋아요', '조아요'],
  ['좋다', '조타'],
  ['좋습니다', '조씀니다'],
  ['놓는', '논는'],
  ['많이', '마니'],
  ['않는', '안는'],
  ['싫어요', '시러요'],
  ['같이', '가치'],
  ['굳이', '구지'],
  ['닫히다', '다치다'],
  ['신라', '실라'],
  ['설날', '설랄'],
  ['국립', '궁닙'],
  ['종로', '종노'],
  ['읽어요', '일거요'],
  ['앉아요', '안자요'],
  ['앉다', '안따'],
  ['젊다', '점따'],
  ['넓다', '널따'],
  ['밟다', '밥따'],
  ['맑게', '말께'],
  ['값이', '갑씨'],
  ['몫이', '목씨'],
  ['없어요', '업써요'],
  ['닭', '닥'],
  ['축하해요', '추카해요'],
  ['못해요', '모태요'],
  ['꽃만', '꼰만'],
  ['있습니다', '읻씀니다'],
  ['했어요', '해써요'],
  ['맛있어요', '마시써요'],
  ['희망', '히망'],
  ['가져요', '가저요'],
  ['할게요', '할께요'],
  // 跨詞
  ['밥 먹어요', '밤 머거요'],
  ['못 해요', '모 태요'],
  ['할 거예요', '할 꺼예요'],
  ['갈 수 있어요', '갈 쑤 이써요'],
  ['길을 걸어요', '기를 거러요'], // 걸어요 不是依存名詞，不能硬音化
  ['서울 거리', '서울 거리'],
  // 標點、數字不受影響
  ['"안녕하세요?" 하고', '"안녕하세요?" 하고'],
  ['4.5달러예요.', '4.5달러예요.'],
];

let failed = 0;
for (const [src, want] of cases) {
  const got = pron(src);
  try {
    assert.equal(got, want);
    console.log(`ok   ${src} → [${got}]  ${rules(src).join('、')}`);
  } catch {
    failed++;
    console.log(`FAIL ${src} → [${got}]，應為 [${want}]  ${rules(src).join('、')}`);
  }
}

// 跨詞變化兩個詞都要列出
const [bap, , meok] = pronounce('밥 먹어요');
assert.ok(
  bap.changes.some((c) => c.rule === 'nasal' && c.cross && c.from === '밥 머' && c.to === '밤 머'),
);
assert.ok(meok.changes.some((c) => c.rule === 'nasal' && c.cross));
assert.deepEqual(bap.diff, [true]);

if (failed) {
  console.log(`\n${failed} 個失敗`);
  process.exit(1);
}
console.log(`\n全部 ${cases.length} 個通過`);
