// 依名稱判斷韓文語音的品質，讓網站自動挑最好的一個。
// 名稱慣例：Edge 的 "Microsoft … Online (Natural)"、Apple 的 "(Premium)/(Enhanced)"、Chrome 的 "Google 한국어"。
export const HIGH_QUALITY = 70;

const isKorean = (v) => /^ko([-_]|$)/i.test(v.lang || '');

export function scoreVoice(v) {
  const n = String(v.name || '').toLowerCase();
  if (/natural|neural|online/.test(n)) return 100;
  if (/premium/.test(n)) return 90;
  if (/enhanced|향상/.test(n)) return 80;
  if (/google/.test(n)) return 70;
  return 0;
}

/** 只留韓文語音，分數高的排前面 */
export function rankVoices(voices) {
  return voices
    .filter(isKorean)
    .map((voice) => ({ voice, score: scoreVoice(voice) }))
    .sort((a, b) => b.score - a.score || a.voice.name.localeCompare(b.voice.name));
}
