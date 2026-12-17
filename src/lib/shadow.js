// 跟讀模式：一句唸完後留給使用者跟讀的時間。
// 跟讀大約需要和原句一樣長，再加一點反應時間。

const MIN_MS = 1500;
const MAX_MS = 20000;

/** 沒量到實際朗讀時間時，用音節數估計（韓文語音約每秒 5 個音節 × 語速）。 */
export function estimateSpeechMs(text, rate = 1) {
  const syllables = (String(text).match(/[가-힣]/g) || []).length;
  const others = (String(text).match(/[0-9A-Za-z]/g) || []).length; // 數字、英文唸起來比較長
  return ((syllables + others * 1.5) / (5 * Math.max(0.1, rate))) * 1000 + 300;
}

/**
 * @param {number|null} spokenMs 實際朗讀時間（量不到就傳 null）
 * @param {string} text 句子
 * @param {number} rate 語速
 */
export function shadowPauseMs(spokenMs, text, rate) {
  const base = spokenMs && spokenMs > 200 ? spokenMs : estimateSpeechMs(text, rate);
  return Math.round(Math.min(MAX_MS, Math.max(MIN_MS, base * 1.2 + 800)));
}
