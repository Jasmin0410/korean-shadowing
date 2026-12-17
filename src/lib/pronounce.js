// 韓文發音變化（依《標準發音法》的常見規則，純規則式，不做詞性分析）。
//
// 一句話切成「詞」（以空白分隔），詞內套用全部規則；
// 相鄰兩詞之間只套用跨詞也一定會發生的：鼻音化、硬音化、激音化，
// 以及冠形詞形 -ㄹ 後面的依存名詞（거、수、것…）硬音化。
//
// 做不到的（需要知道詞的組成或漢字詞）：ㄴ添加（한여름[한녀름]）、
// 사이시옷 硬音化（물가[물까]）、漢字詞 ㄹ 後硬音化（갈등[갈뜽]）、
// 意義詞前的連音（맛없다[마덥다]）等例外。

const BASE = 0xac00;
const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'.split('');
const JUNG = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'.split('');
const JONG = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'.split('')];

// 規則代號（顯示文字在 i18n.js 的 rules / notes）：
// liaison 連音、coda 尾音代表音、cluster 子音群簡化、nasal 鼻音化、lNasal ㄹ鼻音化、liquid 流音化、
// tense 硬音化、aspirate 激音化、hDrop ㅎ脫落、palatal 口蓋音化、vowel 母音簡化

const isSyllable = (ch) => {
  const c = ch.charCodeAt(0);
  return c >= BASE && c <= 0xd7a3;
};

function decompose(ch) {
  const n = ch.charCodeAt(0) - BASE;
  return {
    cho: CHO[Math.floor(n / 588)],
    jung: JUNG[Math.floor((n % 588) / 28)],
    jong: JONG[n % 28],
  };
}

const compose = (s) =>
  String.fromCharCode(
    BASE + (CHO.indexOf(s.cho) * 21 + JUNG.indexOf(s.jung)) * 28 + JONG.indexOf(s.jong),
  );

const NEUTRAL = {
  ㄲ: 'ㄱ',
  ㅋ: 'ㄱ',
  ㄳ: 'ㄱ',
  ㄺ: 'ㄱ',
  ㅅ: 'ㄷ',
  ㅆ: 'ㄷ',
  ㅈ: 'ㄷ',
  ㅊ: 'ㄷ',
  ㅌ: 'ㄷ',
  ㅎ: 'ㄷ',
  ㅍ: 'ㅂ',
  ㅄ: 'ㅂ',
  ㄿ: 'ㅂ',
  ㄵ: 'ㄴ',
  ㄶ: 'ㄴ',
  ㄻ: 'ㅁ',
  ㄼ: 'ㄹ',
  ㄽ: 'ㄹ',
  ㄾ: 'ㄹ',
  ㅀ: 'ㄹ',
};
const CLUSTERS = new Set(['ㄳ', 'ㄵ', 'ㄶ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅄ']);
// 連音時雙收尾音拆開：[留下的, 移過去的]（ㅅ 移過去唸 ㅆ）
const SPLIT = {
  ㄳ: ['ㄱ', 'ㅆ'],
  ㄵ: ['ㄴ', 'ㅈ'],
  ㄺ: ['ㄹ', 'ㄱ'],
  ㄻ: ['ㄹ', 'ㅁ'],
  ㄼ: ['ㄹ', 'ㅂ'],
  ㄽ: ['ㄹ', 'ㅆ'],
  ㄾ: ['ㄹ', 'ㅌ'],
  ㄿ: ['ㄹ', 'ㅍ'],
  ㅄ: ['ㅂ', 'ㅆ'],
};
const TENSE = { ㄱ: 'ㄲ', ㄷ: 'ㄸ', ㅂ: 'ㅃ', ㅅ: 'ㅆ', ㅈ: 'ㅉ' };
const ASPIRATE = { ㄱ: 'ㅋ', ㄷ: 'ㅌ', ㅂ: 'ㅍ', ㅈ: 'ㅊ' };
const H_CODA = { ㅎ: '', ㄶ: 'ㄴ', ㅀ: 'ㄹ' };
// 收尾音 + ㅎ → [留下的收尾, 合成的送氣音]
const BEFORE_H = {
  ㄱ: ['', 'ㅋ'],
  ㄲ: ['', 'ㅋ'],
  ㄺ: ['ㄹ', 'ㅋ'],
  ㄷ: ['', 'ㅌ'],
  ㅅ: ['', 'ㅌ'],
  ㅆ: ['', 'ㅌ'],
  ㅌ: ['', 'ㅌ'],
  ㅈ: ['', 'ㅊ'],
  ㅊ: ['', 'ㅊ'],
  ㄵ: ['ㄴ', 'ㅊ'],
  ㅂ: ['', 'ㅍ'],
  ㅍ: ['', 'ㅍ'],
  ㄼ: ['ㄹ', 'ㅍ'],
};
// 用言詞幹的雙收尾音（앉고、젊다、넓게、핥지）後面的 ㄱㄷㅅㅈ 硬音化
const STEM_CLUSTERS = new Set(['ㄵ', 'ㄻ', 'ㄼ', 'ㄾ', 'ㄺ']);

// 冠形詞形 -ㄹ 後面接這些依存名詞時硬音化：할 거예요、갈 수 있어요、먹을 것
const DEPENDENT_NOUN =
  /^(거(예요|에요|야|지|니까|라|든|고|는|를|도)?|것.*|게(요)?|걸(요)?|수(가|도|는|밖에|만)?|줄(을|이|은|도)?|데(가|는|도|에)?)$/;
// 詞內的 -ㄹ게요、-ㄹ걸、-ㄹ수록
const L_ENDING = /^(게요|걸|걸요|수록)$/;

const stripPunct = (w) => w.replace(/[^가-힣]/g, '');

/**
 * @returns {{ text: string, space: boolean, hangul: boolean, pron: string,
 *   diff: boolean[], changes: { rule: string, note: string, from: string, to: string, cross: boolean }[] }[]}
 */
export function pronounce(sentence) {
  const tokens = String(sentence ?? '')
    .split(/(\s+)/)
    .filter((t) => t !== '');
  const words = tokens.map((text) => ({
    text,
    space: /^\s+$/.test(text),
    hangul: false,
    pron: text,
    diff: [],
    changes: [],
  }));

  // 每個韓文音節一筆；w = 所屬詞、k = 在詞裡的位置
  const syl = [];
  words.forEach((word, w) => {
    if (word.space) return;
    for (let k = 0; k < word.text.length; k++) {
      const ch = word.text[k];
      if (!isSyllable(ch)) continue;
      word.hangul = true;
      const s = decompose(ch);
      syl.push({ ...s, oj: s.jong, oc: s.cho, orig: ch, w, k });
    }
  });

  // 兩個音節的關係：'in' 同一詞內緊鄰；'space' 只隔空白的相鄰兩詞；否則 null
  const kind = (i) => {
    const a = syl[i];
    const b = syl[i + 1];
    if (!b) return null;
    if (a.w === b.w) return b.k === a.k + 1 ? 'in' : null;
    const wa = words[a.w].text;
    if (b.w === a.w + 2 && words[a.w + 1].space && a.k === wa.length - 1 && b.k === 0)
      return 'space';
    return null;
  };
  const kinds = syl.map((_, i) => kind(i));

  const changes = [];
  const apply = (rule, idxs, mutate, note) => {
    const from = idxs.map((i) => compose(syl[i]));
    mutate();
    const to = idxs.map((i) => compose(syl[i]));
    if (from.join() !== to.join()) changes.push({ rule, note: note ?? rule, idxs, from, to });
  };
  const pairs = (allowSpace, fn) => {
    for (let i = 0; i < syl.length - 1; i++) {
      const k = kinds[i];
      if (k === 'in' || (allowSpace && k === 'space')) fn(syl[i], syl[i + 1], [i, i + 1], k);
    }
  };

  // 1. 口蓋音化：굳이[구지]、같이[가치]、닫히다[다치다]
  pairs(false, (a, b, ix) => {
    if (
      b.cho === 'ㅇ' &&
      b.jung === 'ㅣ' &&
      (a.jong === 'ㄷ' || a.jong === 'ㅌ' || a.jong === 'ㄾ')
    ) {
      apply('palatal', ix, () => {
        b.cho = a.jong === 'ㄷ' ? 'ㅈ' : 'ㅊ';
        a.jong = a.jong === 'ㄾ' ? 'ㄹ' : '';
      });
    } else if (a.jong === 'ㄷ' && b.cho === 'ㅎ' && b.jung === 'ㅣ') {
      apply('palatal', ix, () => {
        a.jong = '';
        b.cho = 'ㅊ';
      });
    }
  });

  // 2. ㅎ 相關：좋고[조코]、축하[추카]、좋아[조아]、놓는[논는]、좋소[조쏘]
  pairs(true, (a, b, ix, k) => {
    if (k === 'in' && a.jong in H_CODA) {
      const rest = H_CODA[a.jong];
      if (b.cho in ASPIRATE && b.cho !== 'ㅂ') {
        apply('aspirate', ix, () => {
          b.cho = ASPIRATE[b.cho];
          a.jong = rest;
        });
      } else if (b.cho === 'ㅅ') {
        apply(
          'tense',
          ix,
          () => {
            b.cho = 'ㅆ';
            a.jong = rest;
          },
          'hS',
        );
      } else if (b.cho === 'ㄴ') {
        if (a.jong === 'ㅎ') apply('nasal', ix, () => (a.jong = 'ㄴ'), 'hN');
        else apply('hDrop', ix, () => (a.jong = rest));
      } else if (b.cho === 'ㅇ') {
        apply('hDrop', ix, () => (a.jong = rest));
      }
    } else if (b.cho === 'ㅎ' && a.jong in BEFORE_H) {
      // 跨詞只有 ㄱㄷㅂ 類：못 해요[모태요]、몇 해
      apply('aspirate', ix, () => {
        [a.jong, b.cho] = BEFORE_H[a.jong];
      });
    }
  });

  // 3. 連音：먹어요[머거요]、읽어요[일거요]、값이[갑씨]
  pairs(false, (a, b, ix) => {
    if (b.cho !== 'ㅇ' || a.jong === '' || a.jong === 'ㅇ') return;
    apply('liaison', ix, () => {
      if (a.jong in SPLIT) [a.jong, b.cho] = SPLIT[a.jong];
      else [a.jong, b.cho] = ['', a.jong];
    });
  });

  // 4. 收尾音只剩代表音：옷[옫]、닭[닥]、밟다[밥따]、맑게[말께]
  syl.forEach((a, i) => {
    if (!(a.jong in NEUTRAL)) return;
    const next = kinds[i] === 'in' ? syl[i + 1] : null;
    let to = NEUTRAL[a.jong];
    if (a.jong === 'ㄺ' && next?.cho === 'ㄱ') to = 'ㄹ';
    if (a.jong === 'ㄼ' && a.orig === '밟') to = 'ㅂ';
    apply(CLUSTERS.has(a.jong) ? 'cluster' : 'coda', [i], () => (a.jong = to));
  });

  // 5. 硬音化
  pairs(true, (a, b, ix, k) => {
    if (!(b.cho in TENSE)) return;
    if (['ㄱ', 'ㄷ', 'ㅂ'].includes(a.jong)) {
      apply('tense', ix, () => (b.cho = TENSE[b.cho])); // 학교[학꾜]、있다[읻따]
    } else if (k === 'in' && STEM_CLUSTERS.has(a.oj) && b.oc !== 'ㅇ' && b.cho !== 'ㅂ') {
      apply('tense', ix, () => (b.cho = TENSE[b.cho]), 'stemTense'); // 앉다[안따]
    } else if (a.jong === 'ㄹ' && a.oj === 'ㄹ') {
      const word = words[b.w].text;
      const rest = stripPunct(k === 'space' ? word : word.slice(b.k));
      const re = k === 'space' ? DEPENDENT_NOUN : L_ENDING;
      if (re.test(rest)) {
        apply('tense', ix, () => (b.cho = TENSE[b.cho]), 'lTense');
      }
    }
  });

  // 6. ㄹ鼻音化 → 流音化 → 鼻音化：국립[궁닙]、신라[실라]、합니다[함니다]、밥 먹어요[밤 머거요]
  pairs(false, (a, b, ix) => {
    if (b.cho === 'ㄹ' && ['ㅁ', 'ㅇ', 'ㄱ', 'ㄷ', 'ㅂ'].includes(a.jong))
      apply('lNasal', ix, () => (b.cho = 'ㄴ'));
  });
  pairs(false, (a, b, ix) => {
    if (a.jong === 'ㄴ' && b.cho === 'ㄹ') apply('liquid', ix, () => (a.jong = 'ㄹ'));
    else if (a.jong === 'ㄹ' && b.cho === 'ㄴ') apply('liquid', ix, () => (b.cho = 'ㄹ'));
  });
  pairs(true, (a, b, ix) => {
    const NASAL = { ㄱ: 'ㅇ', ㄷ: 'ㄴ', ㅂ: 'ㅁ' };
    if (a.jong in NASAL && (b.cho === 'ㄴ' || b.cho === 'ㅁ'))
      apply('nasal', ix, () => (a.jong = NASAL[a.jong]));
  });

  // 7. 母音：희망[히망]、가져요[가저요]
  syl.forEach((a, i) => {
    if (a.jung === 'ㅢ' && a.cho !== 'ㅇ') {
      apply('vowel', [i], () => (a.jung = 'ㅣ'), 'ui');
    } else if (a.jung === 'ㅕ' && ['ㅈ', 'ㅉ', 'ㅊ'].includes(a.cho)) {
      apply('vowel', [i], () => (a.jung = 'ㅓ'), 'yeo');
    }
  });

  // 組回每個詞
  const chars = words.map((w) => w.text.split(''));
  const diff = words.map((w) => w.text.split('').map(() => false));
  syl.forEach((s) => {
    const ch = compose(s);
    chars[s.w][s.k] = ch;
    diff[s.w][s.k] = ch !== s.orig;
  });
  words.forEach((w, i) => {
    w.pron = chars[i].join('');
    w.diff = diff[i];
  });

  for (const c of changes) {
    const ws = [...new Set(c.idxs.map((i) => syl[i].w))];
    const cross = ws.length > 1;
    const entry = {
      rule: c.rule,
      note: c.note,
      from: c.from.join(cross ? ' ' : ''),
      to: c.to.join(cross ? ' ' : ''),
      cross,
    };
    for (const w of ws) words[w].changes.push(entry);
  }
  return words;
}
