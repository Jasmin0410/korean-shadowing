import assert from 'node:assert/strict';
import { estimateSpeechMs, shadowPauseMs } from '../src/lib/shadow.js';

// 有量到朗讀時間：時間 × 1.2 + 0.8 秒
assert.equal(shadowPauseMs(2000, '', 1), 3200);
// 太短的量測值不可信，改用估計；短句至少 1.5 秒
assert.equal(shadowPauseMs(50, '네.', 1), 1500);
// 沒量到：長句比短句停得久，語速慢停得久
const short = shadowPauseMs(null, '저는 학생이에요.', 1);
const long = shadowPauseMs(null, '점심에는 친구와 같이 김밥을 먹어요. 김밥은 4.5달러예요.', 1);
assert.ok(long > short, `${long} > ${short}`);
assert.ok(shadowPauseMs(null, '저는 학생이에요.', 0.6) > short);
// 上限 20 秒
assert.equal(shadowPauseMs(60000, '', 1), 20000);
assert.ok(estimateSpeechMs('가나다라마', 1) > 1000);
console.log(`通過跟讀停頓測試（短句 ${short} ms、長句 ${long} ms）`);
