// 韓文發音規則說明頁的內容（中英雙語）。
// 依據：「표준어 규정」제2부「표준 발음법」（문교부 고시 제88-2호，1988 年公布、1989 年施行）。
// 例詞大多取自條文本身；為了好讀，省略了表示長音的「ː」。
//
// 每個 section 的 id 同時是頁面上的錨點（pronunciation.html#nasal）。
// 和 pronounce.js 規則代號相同的 id，就是發音標註會顯示的那個規則。
// auto: true 表示網站的發音標註會自動標出；test/pronunciationGuide.test.mjs 會檢查
// 這些例詞的發音和 pronounce.js 算出來的一樣。auto: false 的需要知道詞義或詞源，網站判斷不了。
//
// 例詞格式：[原文, 標準發音, 英文意思, 中文意思, （選填）常見的錯誤唸法]
// 標準發音可以有多個，用「/」分開，第一個是原則。

export const SOURCE_URL =
  'https://ko.wikisource.org/wiki/%ED%91%9C%EC%A4%80%EC%96%B4_%EA%B7%9C%EC%A0%95';

export const GUIDE = [
  {
    id: 'coda',
    art: '제8·9항',
    title: { en: 'Final consonants: only 7 sounds', zh: '收尾音只有 7 個代表音' },
    blocks: [
      {
        auto: true,
        text: {
          en: 'A final consonant (받침) is never released, so many letters sound the same at the end of a syllable. Before another consonant or at the end of a word, every final is pronounced as one of 7 sounds.',
          zh: '收尾音（받침）不會把氣送出來，所以很多字母在字尾聽起來一樣。後面接子音或在詞尾時，所有收尾音都只唸 7 個代表音之一。',
        },
        cols: { en: ['Sounds as', 'Final letters'], zh: ['唸成', '收尾字母'] },
        table: [
          ['ㄱ', 'ㄱ ㄲ ㅋ'],
          ['ㄴ', 'ㄴ'],
          ['ㄷ', 'ㄷ ㅅ ㅆ ㅈ ㅊ ㅌ ㅎ'],
          ['ㄹ', 'ㄹ'],
          ['ㅁ', 'ㅁ'],
          ['ㅂ', 'ㅂ ㅍ'],
          ['ㅇ', 'ㅇ'],
        ],
        examples: [
          ['부엌', '부억', 'kitchen', '廚房'],
          ['밖', '박', 'outside', '外面'],
          ['옷', '옫', 'clothes', '衣服'],
          ['꽃', '꼳', 'flower', '花'],
          ['낮', '낟', 'daytime', '白天'],
          ['앞', '압', 'front', '前面'],
        ],
      },
    ],
  },
  {
    id: 'cluster',
    art: '제10·11항',
    title: { en: 'Double final consonants', zh: '雙收尾音只唸一個' },
    blocks: [
      {
        auto: true,
        h: { en: 'Read the left one: ㄳ ㄵ ㄼ ㄽ ㄾ ㅄ', zh: '唸左邊：ㄳ ㄵ ㄼ ㄽ ㄾ ㅄ' },
        text: {
          en: 'Before a consonant or at the end of a word, only one of the two consonants is pronounced. For these, it is the left one.',
          zh: '後面接子音或在詞尾時，兩個子音只唸一個。這幾個唸左邊的。',
        },
        examples: [
          ['넋', '넉', 'soul', '魂'],
          ['앉다', '안따', 'to sit', '坐'],
          ['여덟', '여덜', 'eight', '八'],
          ['값', '갑', 'price', '價格'],
          ['없다', '업따', 'to not exist', '沒有'],
        ],
      },
      {
        auto: true,
        h: { en: 'Read the right one: ㄺ ㄻ ㄿ', zh: '唸右邊：ㄺ ㄻ ㄿ' },
        examples: [
          ['닭', '닥', 'chicken', '雞'],
          ['삶', '삼', 'life', '人生'],
          ['젊다', '점따', 'to be young', '年輕'],
          ['읊다', '읍따', 'to recite', '吟誦'],
        ],
      },
      {
        auto: true,
        h: { en: 'Exceptions', zh: '例外' },
        text: {
          en: 'The verb stem 밟- is read [밥] before a consonant. A verb stem ending in ㄺ is read [ㄹ] before ㄱ.',
          zh: '動詞詞幹 밟- 後面接子音時唸 [밥]。以 ㄺ 收尾的動詞詞幹，後面接 ㄱ 時唸 [ㄹ]。',
        },
        examples: [
          ['밟다', '밥따', 'to step on', '踩'],
          ['맑게', '말께', 'clearly', '清澈地'],
          ['읽고', '일꼬', 'read and…', '讀了然後…'],
        ],
      },
    ],
  },
  {
    id: 'liaison',
    art: '제13–15항',
    title: { en: 'Liaison (linking)', zh: '連音' },
    blocks: [
      {
        auto: true,
        text: {
          en: 'When a syllable with a final consonant is followed by a vowel (a syllable starting with silent ㅇ), the final consonant moves over and is pronounced as the next syllable’s first sound.',
          zh: '有收尾音的字，後面接母音（以不發音的 ㅇ 開頭的字）時，收尾音會移到下一個字，當作它的初聲來唸。',
        },
        examples: [
          ['먹어요', '머거요', 'eat', '吃'],
          ['한국어', '한구거', 'Korean language', '韓文'],
          ['옷이', '오시', 'clothes (subject)', '衣服（主詞）'],
          ['꽃을', '꼬츨', 'flower (object)', '花（受詞）'],
          ['밭에', '바테', 'in the field', '在田裡'],
        ],
      },
      {
        auto: true,
        h: { en: 'Double finals', zh: '雙收尾音' },
        text: {
          en: 'Only the second consonant moves over; the first one stays. A ㅅ that moves over is pronounced [ㅆ].',
          zh: '只有第二個子音移過去，第一個留在原位。移過去的 ㅅ 唸成 [ㅆ]。',
        },
        examples: [
          ['닭을', '달글', 'chicken (object)', '雞（受詞）'],
          ['앉아', '안자', 'sit', '坐'],
          ['읽어요', '일거요', 'read', '讀'],
          ['없어요', '업써요', 'there isn’t', '沒有'],
        ],
      },
      {
        auto: true,
        h: { en: 'A final ㅇ never moves', zh: '收尾的 ㅇ 不會移過去' },
        examples: [
          ['고양이', '고양이', 'cat', '貓'],
          ['영어', '영어', 'English', '英文'],
        ],
      },
      {
        auto: false,
        h: {
          en: 'Before a separate word: change first, then link',
          zh: '後面是另一個實詞：先變代表音再連音',
        },
        text: {
          en: 'If what follows is a word with its own meaning (not a particle or ending), the final is first changed to its representative sound and only then moved over. Telling these apart needs word knowledge, so the site can’t mark them. 맛있다 and 멋있다 may also be read [마싣따] and [머싣따], and that is what most people say.',
          zh: '後面接的如果是有實際意義的詞（不是助詞或語尾），收尾音要先變成代表音再移過去。這要知道詞的組成才分得出來，網站無法自動標註。맛있다、멋있다 也可以唸 [마싣따]、[머싣따]，實際上大多數人都這樣唸。',
        },
        examples: [
          ['맛없다', '마덥따', 'to taste bad', '不好吃'],
          ['겉옷', '거돋', 'outerwear', '外衣'],
          ['맛있다', '마딛따/마싣따', 'to be tasty', '好吃'],
        ],
      },
    ],
  },
  {
    id: 'nasal',
    art: '제18항',
    title: { en: 'Nasalization', zh: '鼻音化' },
    blocks: [
      {
        auto: true,
        text: {
          en: 'A final ㄱ, ㄷ or ㅂ sound (including letters pronounced that way, such as ㅋ, ㅅ, ㅈ, ㅍ) followed by ㄴ or ㅁ becomes the nasal [ㅇ], [ㄴ] or [ㅁ]. This also happens across a space when the words are said together.',
          zh: '收尾的 ㄱ、ㄷ、ㅂ 音（包括唸成這幾個音的 ㅋ、ㅅ、ㅈ、ㅍ 等）遇到 ㄴ 或 ㅁ，會變成鼻音 [ㅇ]、[ㄴ]、[ㅁ]。兩個詞連著唸時，跨過空格也會發生。',
        },
        cols: { en: ['Change', 'Example'], zh: ['變化', '例子'] },
        table: [
          ['ㄱ → ㅇ', '먹는 → [멍는]'],
          ['ㄷ → ㄴ', '옛날 → [옌날]'],
          ['ㅂ → ㅁ', '합니다 → [함니다]'],
        ],
        examples: [
          ['먹는', '멍는', 'eating', '正在吃的'],
          ['국물', '궁물', 'soup broth', '湯'],
          ['옛날', '옌날', 'the old days', '從前'],
          ['감사합니다', '감사함니다', 'thank you', '謝謝'],
          ['앞마당', '암마당', 'front yard', '前院'],
          ['밥 먹는다', '밤멍는다', 'eat a meal', '吃飯'],
        ],
      },
    ],
  },
  {
    id: 'lNasal',
    art: '제19항',
    title: { en: 'ㄹ becomes [ㄴ]', zh: 'ㄹ 鼻音化' },
    blocks: [
      {
        auto: true,
        text: {
          en: 'ㄹ after a final ㅁ or ㅇ is pronounced [ㄴ]. After a final ㄱ or ㅂ, the ㄹ becomes [ㄴ] too, and then the ㄱ/ㅂ is nasalized as well.',
          zh: 'ㄹ 接在收尾 ㅁ、ㅇ 後面，唸成 [ㄴ]。接在收尾 ㄱ、ㅂ 後面也會變成 [ㄴ]，而且前面的 ㄱ、ㅂ 會再跟著鼻音化。',
        },
        examples: [
          ['강릉', '강능', 'Gangneung (city)', '江陵（城市）'],
          ['대통령', '대통녕', 'president', '總統'],
          ['심리', '심니', 'psychology', '心理'],
          ['정류장', '정뉴장', 'bus stop', '公車站'],
          ['국립', '궁닙', 'national (institution)', '國立'],
          ['협력', '혐녁', 'cooperation', '合作'],
        ],
      },
    ],
  },
  {
    id: 'liquid',
    art: '제20항',
    title: { en: 'Liquidization: ㄴ + ㄹ → [ㄹㄹ]', zh: '流音化：ㄴ 和 ㄹ 相鄰唸 [ㄹㄹ]' },
    blocks: [
      {
        auto: true,
        text: {
          en: 'When ㄴ and ㄹ meet, in either order, the ㄴ is pronounced [ㄹ].',
          zh: 'ㄴ 和 ㄹ 相鄰時，不管誰在前面，ㄴ 都唸成 [ㄹ]。',
        },
        examples: [
          ['신라', '실라', 'Silla (ancient kingdom)', '新羅（古國）'],
          ['연락', '열락', 'contact', '聯絡'],
          ['한라산', '할라산', 'Hallasan (mountain)', '漢拏山'],
          ['설날', '설랄', 'Lunar New Year', '農曆新年'],
          ['칼날', '칼랄', 'knife blade', '刀刃'],
        ],
      },
      {
        auto: false,
        h: { en: 'Exceptions: read [ㄴㄴ]', zh: '例外：唸 [ㄴㄴ]' },
        text: {
          en: 'In some Sino-Korean compounds where a suffix such as 란, 량, 력 or 류 is attached to a word ending in ㄴ, the ㄹ becomes [ㄴ] instead. The site can’t tell these apart and may mark them as [ㄹㄹ].',
          zh: '有些漢字詞是在 ㄴ 收尾的詞後面接上 란、량、력、류 等字，這時反過來把 ㄹ 唸成 [ㄴ]。網站分不出來，可能會標成 [ㄹㄹ]。',
        },
        examples: [
          ['의견란', '의견난', 'comments section', '意見欄'],
          ['생산량', '생산냥', 'production volume', '產量'],
          ['결단력', '결딴녁', 'decisiveness', '決斷力'],
        ],
      },
    ],
  },
  {
    id: 'tense',
    art: '제23–28·30항',
    title: { en: 'Tensification', zh: '硬音化' },
    blocks: [
      {
        auto: true,
        h: { en: 'After a final ㄱ, ㄷ, ㅂ sound', zh: '接在收尾 ㄱ、ㄷ、ㅂ 音後面' },
        text: {
          en: 'ㄱ, ㄷ, ㅂ, ㅅ, ㅈ after a final ㄱ, ㄷ or ㅂ sound become tense: [ㄲ, ㄸ, ㅃ, ㅆ, ㅉ]. This is the most common sound change in everyday Korean.',
          zh: '收尾音是 ㄱ、ㄷ、ㅂ 音時，後面的 ㄱ、ㄷ、ㅂ、ㅅ、ㅈ 唸成硬音 [ㄲ、ㄸ、ㅃ、ㅆ、ㅉ]。這是日常韓文最常見的發音變化。',
        },
        examples: [
          ['학교', '학꾜', 'school', '學校'],
          ['식당', '식땅', 'restaurant', '餐廳'],
          ['국밥', '국빱', 'rice soup', '湯飯'],
          ['옆집', '엽찝', 'next door', '隔壁'],
          ['있다', '읻따', 'to be, to have', '有、在'],
        ],
      },
      {
        auto: true,
        h: {
          en: 'After verb stems ending in ㄵ ㄻ ㄼ ㄾ',
          zh: '接在 ㄵ ㄻ ㄼ ㄾ 收尾的動詞詞幹後面',
        },
        examples: [
          ['앉고', '안꼬', 'sit and…', '坐著…'],
          ['젊지', '점찌', 'young, isn’t it', '很年輕吧'],
          ['넓게', '널께', 'widely', '寬廣地'],
          ['핥다', '할따', 'to lick', '舔'],
        ],
      },
      {
        auto: true,
        h: { en: 'After the -(으)ㄹ form', zh: '接在 -(으)ㄹ 後面' },
        text: {
          en: 'After the future/adnominal -(으)ㄹ, a following ㄱ, ㄷ, ㅂ, ㅅ, ㅈ becomes tense, whether it is a separate word (거, 수, 것, 데) or part of the ending (-ㄹ게요, -ㄹ수록).',
          zh: '在表示未來或修飾的 -(으)ㄹ 後面，接著的 ㄱ、ㄷ、ㅂ、ㅅ、ㅈ 唸成硬音。不管是分開寫的詞（거、수、것、데），還是語尾的一部分（-ㄹ게요、-ㄹ수록）都一樣。',
        },
        examples: [
          ['할 거예요', '할꺼예요', 'I will do it', '我會做'],
          ['갈 수 있어요', '갈쑤이써요', 'I can go', '我可以去'],
          ['먹을게요', '머글께요', 'I’ll eat', '我要吃了'],
          ['할수록', '할쑤록', 'the more you do', '越做越…'],
        ],
      },
      {
        auto: false,
        h: { en: 'Not shown by the site', zh: '網站無法自動標註的硬音化' },
        text: {
          en: 'These depend on the word’s meaning or origin, so they have to be learned word by word: (1) in Sino-Korean words, ㄷ, ㅅ, ㅈ after ㄹ become tense; (2) in compound words with a hidden 사이시옷 (“in-between ㅅ”), the second part starts with a tense sound; (3) verb stems ending in a single ㄴ or ㅁ also tense the next ending.',
          zh: '這幾種要看詞義或詞源，只能一個詞一個詞記：(1) 漢字詞裡，ㄹ 後面的 ㄷ、ㅅ、ㅈ 唸成硬音；(2) 有「隱藏 사이시옷（中間的 ㅅ）」的合成詞，後一個詞的開頭唸硬音；(3) 以單一個 ㄴ 或 ㅁ 收尾的動詞詞幹，後面的語尾也唸硬音。',
        },
        examples: [
          ['갈등', '갈뜽', 'conflict', '矛盾、衝突'],
          ['발전', '발쩐', 'development', '發展'],
          ['물가', '물까', 'prices (of goods)', '物價'],
          ['눈동자', '눈똥자', 'pupil (of the eye)', '瞳孔'],
          ['아침밥', '아침빱', 'breakfast', '早餐'],
          ['신고', '신꼬', 'wear (shoes) and…', '穿著（鞋）…'],
          ['냇가', '내까/낻까', 'streamside', '溪邊'],
        ],
      },
    ],
  },
  {
    id: 'aspirate',
    art: '제12항',
    title: { en: 'Aspiration: ㅎ merges', zh: '激音化：ㅎ 合併成送氣音' },
    blocks: [
      {
        auto: true,
        text: {
          en: 'ㅎ next to ㄱ, ㄷ, ㅂ or ㅈ (in either order) merges with it into the aspirated [ㅋ, ㅌ, ㅍ, ㅊ].',
          zh: 'ㅎ 和 ㄱ、ㄷ、ㅂ、ㅈ 相鄰時（不管誰在前面），會合成送氣音 [ㅋ、ㅌ、ㅍ、ㅊ]。',
        },
        examples: [
          ['좋다', '조타', 'to be good', '好'],
          ['놓고', '노코', 'put and…', '放著…'],
          ['많지', '만치', 'a lot, isn’t it', '很多吧'],
          ['축하', '추카', 'congratulations', '祝賀'],
          ['입학', '이팍', 'school admission', '入學'],
          ['맏형', '마텽', 'eldest brother', '大哥'],
        ],
      },
    ],
  },
  {
    id: 'hDrop',
    art: '제12항',
    title: { en: 'Other changes of final ㅎ', zh: '收尾 ㅎ 的其他變化' },
    blocks: [
      {
        auto: true,
        h: { en: 'Before a vowel: silent', zh: '後面接母音：不發音' },
        examples: [
          ['좋아요', '조아요', 'it’s good', '很好'],
          ['많이', '마니', 'a lot', '很多'],
          ['싫어요', '시러요', 'I don’t like it', '不喜歡'],
        ],
      },
      {
        auto: true,
        h: { en: 'Before ㅅ: the ㅅ becomes [ㅆ]', zh: '後面接 ㅅ：ㅅ 唸成 [ㅆ]' },
        examples: [
          ['좋습니다', '조씀니다', 'it’s good (formal)', '很好（格式體）'],
          ['많소', '만쏘', 'there are many (old style)', '很多（古風說法）'],
        ],
      },
      {
        auto: true,
        h: { en: 'Before ㄴ', zh: '後面接 ㄴ' },
        text: {
          en: 'A final ㅎ before ㄴ is pronounced [ㄴ]. In ㄶ and ㅀ the ㅎ just drops (and ㅀ then follows the ㄹ + ㄴ rule).',
          zh: '收尾 ㅎ 後面接 ㄴ 時唸成 [ㄴ]。ㄶ、ㅀ 的 ㅎ 則直接不發音（ㅀ 之後再照 ㄹ＋ㄴ 的流音化規則）。',
        },
        examples: [
          ['놓는', '논는', 'putting', '正在放的'],
          ['않는', '안는', 'not doing', '不做的'],
          ['뚫는', '뚤른', 'piercing', '正在鑽的'],
        ],
      },
    ],
  },
  {
    id: 'palatal',
    art: '제17항',
    title: { en: 'Palatalization', zh: '口蓋音化' },
    blocks: [
      {
        auto: true,
        text: {
          en: 'A final ㄷ or ㅌ followed by the vowel 이 (in a particle or suffix) is pronounced [ㅈ] or [ㅊ]. ㄷ + 히 becomes [치].',
          zh: '收尾 ㄷ、ㅌ 後面接助詞或詞尾的「이」時，唸成 [ㅈ]、[ㅊ]。ㄷ 後面接「히」時唸成 [치]。',
        },
        examples: [
          ['같이', '가치', 'together', '一起'],
          ['굳이', '구지', 'insistently', '硬是'],
          ['해돋이', '해도지', 'sunrise', '日出'],
          ['밭이', '바치', 'field (subject)', '田（主詞）'],
          ['닫히다', '다치다', 'to be closed', '被關上'],
        ],
      },
    ],
  },
  {
    id: 'nAdd',
    art: '제29항',
    title: { en: 'ㄴ insertion', zh: 'ㄴ 添加' },
    blocks: [
      {
        auto: false,
        text: {
          en: 'In compound words, when the first part ends in a consonant and the second part starts with 이, 야, 여, 요 or 유, an extra [ㄴ] is added (after ㄹ it becomes [ㄹ]). This needs word knowledge, so the site can’t mark it — it may even show plain liaison instead.',
          zh: '合成詞裡，前一個部分以子音收尾、後一個部分以 이、야、여、요、유 開頭時，會多加一個 [ㄴ] 音（在 ㄹ 後面則變成 [ㄹ]）。這要知道詞的組成，網站無法自動標註，甚至可能誤標成一般的連音。',
        },
        examples: [
          ['한여름', '한녀름', 'midsummer', '盛夏'],
          ['꽃잎', '꼰닙', 'petal', '花瓣'],
          ['솜이불', '솜니불', 'cotton quilt', '棉被'],
          ['서울역', '서울력', 'Seoul Station', '首爾站'],
          ['할 일', '할릴', 'things to do', '要做的事'],
        ],
      },
      {
        auto: false,
        h: { en: 'No insertion, or both allowed', zh: '不添加，或兩種都可以' },
        examples: [
          ['금융', '금늉/그뮹', 'finance', '金融'],
          ['검열', '검녈/거멸', 'censorship', '檢閱'],
          ['송별연', '송벼련', 'farewell party', '歡送會'],
        ],
      },
    ],
  },
  {
    id: 'vowel',
    art: '제5항',
    title: { en: 'Vowels ㅢ and ㅖ', zh: '母音 ㅢ 和 ㅖ' },
    blocks: [
      {
        auto: true,
        h: { en: 'ㅢ after a consonant → [ㅣ]', zh: '子音後面的 ㅢ → [ㅣ]' },
        examples: [
          ['희망', '히망', 'hope', '希望'],
          ['무늬', '무니', 'pattern', '花紋'],
          ['띄어쓰기', '띠어쓰기', 'word spacing', '分寫（空格）'],
        ],
      },
      {
        auto: false,
        h: { en: '의 in other positions', zh: '其他位置的 의' },
        text: {
          en: 'At the start of a word, 의 is a true diphthong (의사 [의사]). Elsewhere it may also be read [이], and the particle 의 (“of”) may be read [에] — which is how most people say it.',
          zh: '詞首的「의」照原本的雙母音唸（의사 [의사]）。不在詞首時也可以唸 [이]；表示「的」的助詞「의」可以唸 [에]，實際上大多數人都這樣唸。',
        },
        examples: [
          ['의사', '의사', 'doctor', '醫生'],
          ['주의', '주의/주이', 'caution', '注意'],
          ['회의', '회의/회이', 'meeting', '會議'],
          ['우리의', '우리의/우리에', 'our', '我們的'],
        ],
      },
      {
        auto: false,
        h: { en: 'ㅖ may be read [ㅔ]', zh: 'ㅖ 可以唸 [ㅔ]' },
        text: {
          en: 'Except in 예 and 례, ㅖ may also be pronounced [ㅔ].',
          zh: '除了「예」和「례」以外，ㅖ 也可以唸成 [ㅔ]。',
        },
        examples: [
          ['시계', '시계/시게', 'clock', '時鐘'],
          ['계속', '계속/게속', 'continuously', '一直'],
          ['차례', '차례', 'order, turn', '順序'],
        ],
      },
    ],
  },
  {
    id: 'noAssim',
    art: '제21항',
    title: { en: 'Common mistake: over-assimilating', zh: '常見錯誤：不要過度同化' },
    blocks: [
      {
        auto: true,
        text: {
          en: 'In fast speech you may hear 감기 as [강기], but the standard does not accept these changes. Only the rules above apply.',
          zh: '說得快時，可能會聽到 감기 唸成 [강기]，但標準發音不承認這種變化，只有上面列出的規則才算。',
        },
        examples: [
          ['감기', '감기', 'a cold', '感冒', '강기'],
          ['옷감', '옫깜', 'fabric', '布料', '옥깜'],
          ['있고', '읻꼬', 'there is and…', '有而且…', '익꼬'],
          ['꽃길', '꼳낄', 'flower path', '花路', '꼭낄'],
        ],
      },
    ],
  },
];
