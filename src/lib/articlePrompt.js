// 產生「請 AI 寫一篇韓文跟讀文章」的指令，讓使用者貼到 ChatGPT、Claude 等工具。
// 介面是英文就產生英文指令、中文就產生中文指令（文章本身一律是韓文）。
// 輸出格式要和 articleText.js 的 parseArticle() 對得上（제목: 開頭）。

export const LEVELS = [
  {
    level: 1,
    band: { zh: '初級', en: 'Beginner' },
    desc: {
      zh: '自我介紹、購物、點餐等最基本的生活場景；約 800 個基本詞彙；以簡單句為主（-아요/어요、-았/었어요、-고、-지만）。',
      en: 'Basic everyday situations such as introducing yourself, shopping and ordering food; about 800 basic words; mostly simple sentences (-아요/어요, -았/었어요, -고, -지만).',
    },
  },
  {
    level: 2,
    band: { zh: '初級', en: 'Beginner' },
    desc: {
      zh: '打電話、拜託別人、使用郵局或銀行等公共設施；約 1,500–2,000 個詞彙；可用 -아서/어서、-(으)니까、-(으)면、-(으)ㄹ 거예요 等連接，句子仍要短。',
      en: 'Phone calls, asking favors, using public services like the post office or bank; about 1,500–2,000 words; connectors such as -아서/어서, -(으)니까, -(으)면, -(으)ㄹ 거예요; sentences still short.',
    },
  },
  {
    level: 3,
    band: { zh: '中級', en: 'Intermediate' },
    desc: {
      zh: '日常生活沒有太大困難，能使用公共設施、維持一般社會關係；能區分口語與書面語；句子可稍長（-는데、-기 때문에、-(으)ㄴ/는 것 같다、-다고 하다）。',
      en: 'Handles daily life, public services and ordinary social relationships; distinguishes spoken and written style; somewhat longer sentences (-는데, -기 때문에, -(으)ㄴ/는 것 같다, -다고 하다).',
    },
  },
  {
    level: 4,
    band: { zh: '中級', en: 'Intermediate' },
    desc: {
      zh: '能理解一般社會議題與簡易新聞；會用常見慣用語與較抽象的詞彙（-는 바람에、-(으)ㄹ 뿐만 아니라、-더라고요）。',
      en: 'Understands general social topics and simple news; uses common idioms and more abstract vocabulary (-는 바람에, -(으)ㄹ 뿐만 아니라, -더라고요).',
    },
  },
  {
    level: 5,
    band: { zh: '高級', en: 'Advanced' },
    desc: {
      zh: '能處理專業領域及政治、經濟、社會、文化等主題，依場合使用正式與非正式語體；可用較複雜的句型與漢字詞。',
      en: 'Handles professional fields and topics in politics, economy, society and culture; switches between formal and informal style; more complex sentence patterns and Sino-Korean words.',
    },
  },
  {
    level: 6,
    band: { zh: '高級', en: 'Advanced' },
    desc: {
      zh: '接近母語者水準，能談論專業與抽象主題；用詞精準、句構多樣，可使用四字成語與慣用語。',
      en: 'Near-native; discusses specialized and abstract topics; precise vocabulary, varied sentence structure, four-character idioms and set expressions.',
    },
  },
];

export const TYPES = [
  {
    id: 'daily',
    register: 'haeyo',
    label: { zh: '日常生活', en: 'Daily life' },
    guide: {
      zh: '描寫一天的生活或一件日常小事（購物、搭地鐵、和朋友見面、做家事等），用第一人稱。',
      en: 'Describe a day or a small everyday event (shopping, taking the subway, meeting a friend, doing chores), in the first person.',
    },
  },
  {
    id: 'story',
    register: 'haeyo',
    label: { zh: '故事', en: 'Story' },
    guide: {
      zh: '一篇有開頭、經過、結尾的短篇故事；人物的行為和反應要合理，結尾自然，不要突兀的反轉。',
      en: 'A short story with a beginning, middle and end; characters act and react believably, and the ending is natural with no abrupt twist.',
    },
  },
  {
    id: 'dialogue',
    register: 'haeyo',
    label: { zh: '對話', en: 'Dialogue' },
    guide: {
      zh: '兩個人之間自然的對話，場景具體（例如在咖啡廳、公司、店裡）。每句台詞獨立一行，以「說話者名字: 」開頭。',
      en: 'A natural conversation between two people in a concrete setting (a café, an office, a shop). Put each line on its own line, starting with "Speaker name: ".',
    },
  },
  {
    id: 'tech',
    register: 'formal',
    label: { zh: '科技', en: 'Technology' },
    guide: {
      zh: '介紹一項大眾常用的科技或相關現象（手機 App、AI、網路購物、電動車等）的用途與影響；客觀說明，不誇大、不做沒有根據的預測。',
      en: 'Explain the uses and effects of a widely used technology or trend (phone apps, AI, online shopping, electric cars); objective, no hype or unfounded predictions.',
    },
  },
  {
    id: 'news',
    register: 'written',
    label: { zh: '新聞', en: 'News' },
    guide: {
      zh: '仿照韓國新聞報導的寫法，報導一則常見類型、合理可信的社會或生活新聞（天氣、交通、地方活動、消費趨勢等）。',
      en: 'Written like a Korean news report, covering a common, plausible kind of local or lifestyle story (weather, traffic, local events, consumer trends).',
    },
  },
  {
    id: 'culture',
    register: 'haeyo',
    label: { zh: '文化', en: 'Culture' },
    guide: {
      zh: '介紹韓國的節日、習俗、飲食或流行文化，內容要符合實際。',
      en: 'Introduce a Korean holiday, custom, food or pop-culture topic, accurately.',
    },
  },
  {
    id: 'travel',
    register: 'haeyo',
    label: { zh: '旅行', en: 'Travel' },
    guide: {
      zh: '在韓國某個真實地點旅行的經驗或介紹；地名、交通方式、當地食物要符合實際。',
      en: 'A trip to, or an introduction of, a real place in Korea; place names, transport and local food must be accurate.',
    },
  },
  {
    id: 'work',
    register: 'haeyo',
    label: { zh: '職場', en: 'Work' },
    guide: {
      zh: '公司生活：開會、和同事或主管溝通、加班、聚餐等，描寫要符合韓國職場的實際情況。',
      en: 'Office life: meetings, talking with coworkers or a manager, overtime, team dinners — true to real Korean workplaces.',
    },
  },
  {
    id: 'health',
    register: 'haeyo',
    label: { zh: '健康', en: 'Health' },
    guide: {
      zh: '運動、飲食、睡眠等生活習慣；建議要合乎一般常識，不要提出醫療診斷或誇大的效果。',
      en: 'Exercise, diet, sleep and other habits; advice must be common sense, with no medical diagnoses or exaggerated claims.',
    },
  },
  {
    id: 'school',
    register: 'haeyo',
    label: { zh: '校園', en: 'School' },
    guide: {
      zh: '學校生活：上課、社團、考試、宿舍、和同學相處等。',
      en: 'School life: classes, clubs, exams, dorms, getting along with classmates.',
    },
  },
  {
    id: 'diary',
    register: 'written',
    label: { zh: '日記', en: 'Diary' },
    guide: {
      zh: '一篇日記，寫當天發生的事和自己的感受。',
      en: 'A diary entry about what happened that day and how the writer felt.',
    },
  },
  {
    id: 'custom',
    register: 'haeyo',
    label: { zh: '自訂', en: 'Custom' },
    guide: { zh: '', en: '' },
  },
];

export const LENGTHS = [
  {
    id: 'short',
    label: { zh: '短', en: 'Short' },
    sentences: { zh: '5–8 句', en: '5–8 sentences' },
  },
  {
    id: 'medium',
    label: { zh: '中', en: 'Medium' },
    sentences: { zh: '10–15 句', en: '10–15 sentences' },
  },
  {
    id: 'long',
    label: { zh: '長', en: 'Long' },
    sentences: { zh: '20–30 句', en: '20–30 sentences' },
  },
];

export const REGISTERS = [
  { id: 'auto', label: { zh: '依文章類型自動', en: 'Auto (by article type)' } },
  {
    id: 'haeyo',
    label: { zh: '해요체（禮貌口語）', en: '해요체 (polite spoken)' },
    rule: { zh: '全文使用 해요체（-아요/어요）。', en: 'Use 해요체 (-아요/어요) throughout.' },
  },
  {
    id: 'formal',
    label: { zh: '합니다체（正式）', en: '합니다체 (formal)' },
    rule: {
      zh: '全文使用 합니다체（-ㅂ니다/습니다）。',
      en: 'Use 합니다체 (-ㅂ니다/습니다) throughout.',
    },
  },
  {
    id: 'banmal',
    label: { zh: '반말（朋友之間）', en: '반말 (casual, between friends)' },
    rule: {
      zh: '全文使用 반말（-아/어、-야），像朋友之間說話。',
      en: 'Use 반말 (-아/어, -야) throughout, as between friends.',
    },
  },
  {
    id: 'written',
    label: { zh: '書面體（-다）', en: 'Written style (-다)' },
    rule: {
      zh: '全文使用書面體（-ㄴ다/는다、-았/었다）。',
      en: 'Use written style (-ㄴ다/는다, -았/었다) throughout.',
    },
  },
];

export const DEFAULT_PROMPT_OPTIONS = {
  level: 2,
  type: 'daily',
  customType: '',
  topic: '',
  length: 'medium',
  register: 'auto',
};

const find = (list, key, value, fallback) => list.find((x) => x[key] === value) ?? fallback;

const TEXT = {
  zh: {
    intro: '請用韓文寫一篇給韓語學習者做「跟讀練習」的文章。',
    level: (lv, band) => `【學習者程度】TOPIK ${lv} 級（${band}）`,
    levelRule: '- 單字和文法不要超出這個程度太多；必須用到較難的詞時，讓前後文能推測出意思。',
    type: (t) => `【文章類型】${t}`,
    anyType: '不限（請自選一個適合跟讀練習的類型）',
    typeWithGuide: (label, guide) => `${label}：${guide}`,
    topic: (t) => `【主題】${t || '請自選一個符合類型、貼近韓國實際生活的主題'}`,
    length: (n) => `【長度】約 ${n}。每句不要太長，方便一句一句跟讀。`,
    register: (r, dialogue) =>
      `【語體】${r}${dialogue ? '（對話中角色依關係自然使用敬語或半語也可以）' : ''}`,
    content: '【內容要求】',
    rules: (facts) => [
      '1. 內容要真實、合乎常理，像韓國人真的會寫、會說的內容；情節、對話和人物反應都要自然，不要荒謬、奇怪或不合邏輯的設定。',
      '2. 使用母語者自然的說法，不要翻譯腔，也不要像教科書例句那樣生硬。',
      `3. ${facts}`,
      '4. 地名、食物、價格、習慣等文化細節要符合韓國現況。',
      '5. 每句話都要完整，以句號、問號或驚嘆號結尾；引用的話用 " " 括起來。',
    ],
    factsNews:
      '不要捏造具體的真實人物、引述、統計數字、日期或機構名稱；需要時用一般性的描述（例如「최근」「많은 사람들」），也不要用「한 조사에 따르면」這類說法包裝編造的數字。',
    facts: '不要捏造具體的真實人物、統計數字或新聞事件。',
    output:
      '【輸出格式】只輸出下面的內容，不要附中文翻譯、羅馬拼音、單字表、解說，也不要用 Markdown 符號（# 或 ** 等）：',
    titleLine: '제목: （韓文標題）',
    bodyLine: '（韓文本文，段落之間空一行）',
  },
  en: {
    intro: 'Please write an article in Korean for a Korean learner to use for shadowing practice.',
    level: (lv, band) => `[Learner level] TOPIK level ${lv} (${band})`,
    levelRule:
      '- Do not go much beyond this level in vocabulary and grammar; if a harder word is necessary, make its meaning guessable from context.',
    type: (t) => `[Article type] ${t}`,
    anyType: 'Any (choose a type that works well for shadowing practice)',
    typeWithGuide: (label, guide) => `${label}: ${guide}`,
    topic: (t) =>
      `[Topic] ${t || 'Choose a topic that fits the type and reflects real life in Korea'}`,
    length: (n) =>
      `[Length] About ${n}. Keep each sentence reasonably short so it can be shadowed one at a time.`,
    register: (r, dialogue) =>
      `[Speech style] ${r}${dialogue ? ' (In a dialogue, characters may naturally use honorific or casual speech depending on their relationship.)' : ''}`,
    content: '[Content requirements]',
    rules: (facts) => [
      '1. The content must be realistic and make sense — something a Korean person would actually write or say. Plot, dialogue and reactions should feel natural; no absurd, strange or illogical setups.',
      '2. Use natural native phrasing — no translationese, and not stiff like textbook example sentences.',
      `3. ${facts}`,
      '4. Cultural details (places, food, prices, customs) must match present-day Korea.',
      '5. Every sentence must be complete and end with a period, question mark or exclamation mark; put quoted speech in " ".',
    ],
    factsNews:
      'Do not invent specific real people, quotes, statistics, dates or organization names; use general wording when needed (e.g. "최근", "많은 사람들"), and do not dress up made-up numbers with phrases like "한 조사에 따르면".',
    facts: 'Do not invent specific real people, statistics or news events.',
    output:
      '[Output format] Output only the following — no translation, romanization, vocabulary list, explanations or Markdown symbols (# or ** etc.):',
    titleLine: '제목: (Korean title)',
    bodyLine: '(Korean body text, with a blank line between paragraphs)',
  },
};

/** @param {'en'|'zh'} lang 指令用的語言 */
export function buildPrompt(options, lang = 'en') {
  const L = lang === 'zh' ? 'zh' : 'en';
  const T = TEXT[L];
  const o = { ...DEFAULT_PROMPT_OPTIONS, ...options };
  const lv = find(LEVELS, 'level', Number(o.level), LEVELS[1]);
  const type = find(TYPES, 'id', o.type, TYPES[0]);
  const len = find(LENGTHS, 'id', o.length, LENGTHS[1]);
  const regId = o.register === 'auto' ? type.register : o.register;
  const reg = find(REGISTERS, 'id', regId, REGISTERS[1]);

  const custom = o.customType.trim();
  const typeLine =
    type.id === 'custom' ? custom || T.anyType : T.typeWithGuide(type.label[L], type.guide[L]);
  const facts = type.id === 'news' || type.id === 'tech' ? T.factsNews : T.facts;

  return [
    T.intro,
    '',
    T.level(lv.level, lv.band[L]),
    `- ${lv.desc[L]}`,
    T.levelRule,
    '',
    T.type(typeLine),
    T.topic(o.topic.trim()),
    T.length(len.sentences[L]),
    T.register(reg.rule[L], type.id === 'dialogue'),
    '',
    T.content,
    ...T.rules(facts),
    '',
    T.output,
    T.titleLine,
    '',
    T.bodyLine,
  ].join('\n');
}
