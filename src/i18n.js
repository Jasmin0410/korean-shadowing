// 介面語言：英文（預設）／繁體中文。
// 語言狀態由 LangProvider.jsx 提供；元件用 useI18n() 取得 { lang, setLang, t }。
// t('key', { name: value }) 取字串，{name} 會換成值；值是 React 元素時回傳陣列，可以直接放進 JSX。

import { createContext, createElement, Fragment, useContext } from 'react';

export const LANGS = [
  ['en', 'EN'],
  ['zh', '中'],
];
export const LANG_KEY = 'kr-reader:lang';

// Google 翻譯的目標語言跟著介面語言
export const TRANSLATE_TARGET = { en: 'en', zh: 'zh-TW' };

const en = {
  loading: 'Loading…',
  untitled: 'Untitled',
  articles: 'Articles',
  storageFail:
    'This browser can’t save data — new articles will be lost on reload. Use “Backup / restore” in the sidebar to copy a backup first.',
  langLabel: 'Language',
  themeToLight: 'Switch to light mode',
  themeToDark: 'Switch to dark mode',
  themeLight: 'Light mode',
  themeDark: 'Dark mode',

  // 文章列表
  articleList: 'Article list',
  newArticle: 'New article',
  sentencesCount: '{n} sent.',
  backup: 'Backup / restore',

  // 閱讀區
  emptyNoArticle:
    'No articles yet. Click “New article” and paste some Korean to start reading sentence by sentence.',
  emptyArticle: 'This article is empty. Click “Edit” to add Korean text.',
  meta: '{n} sentences · {c} characters',
  sample: ' · sample',
  translate: 'Translate',
  translateMark: 'EN',
  translateTitle: 'Show English translation (Google Translate)',
  edit: 'Edit',
  delete: 'Delete',
  confirmDelete: 'Delete?',
  trFailed:
    'Can’t reach Google Translate (you may be offline, or requests are temporarily limited).',
  retry: 'Retry',
  translating: 'Translating…',
  openInGoogle: 'Open in Google Translate',
  playOne: 'Play sentence {n} only',
  playThis: 'Play this sentence only',
  pause: 'Pause',
  yourTurn: 'Your turn',

  // 提示框
  wordTrFailed: 'Translation failed, please try again later',
  pronSame: 'Pronounced as written',
  crossWord: ' (across words)',

  // 播放列
  playerLabel: 'Playback controls',
  prev: 'Previous sentence',
  prevTitle: 'Previous sentence (←)',
  next: 'Next sentence',
  nextTitle: 'Next sentence (→)',
  playAll: 'Play all',
  playAllTitle: 'Play all (Space)',
  pauseTitle: 'Pause (Space)',
  progress: 'Sentence {cur} / {total}',
  statusTurn: 'Your turn',
  statusPlaying: 'Reading',
  statusPaused: 'Paused',
  statusIdle: 'Ready',
  shadow: 'Shadow',
  shadowTitle:
    'Shadowing mode: after each sentence, pause for about as long as it took so you can repeat it',
  speed: 'Speed',
  settings: 'Playback settings',
  repeat: 'Repeat sentence (keeps repeating a sentence you click)',
  listenMode: 'Listening mode (blur sentences you haven’t heard yet)',
  pronHints: 'Show pronunciation changes (hover with a mouse, tap on mobile)',
  gap: 'Pause between sentences',
  gapAuto: ' (set automatically in shadowing mode)',
  gap0: 'No pause',
  gapN: '{n} s',
  rate: 'Speed {r}×',
  voice: 'Voice',
  voiceAuto: 'Auto',
  voiceNone: ' (no Korean voice found)',
  voiceHQ: ' · high quality',
  voiceBasic:
    'Only basic voices were found, so speech will sound robotic — that’s the limit of this device’s voices. For more natural speech: on a computer, use Microsoft Edge (it usually has Microsoft’s “Online (Natural)” Korean voices); on iPhone or Mac, download a Korean “Enhanced” or “Premium” voice in the system’s Spoken Content settings. Reload the page afterwards and it will be used automatically.',
  shortcuts: 'Shortcuts: Space to play / pause, ← → for previous / next sentence.',
  noSpeech: 'This browser doesn’t support speech. Please use Chrome, Edge or Safari.',
  noKoreanVoice:
    'No Korean voice found — playback may be silent or read in the wrong language. Install a Korean voice in your system’s speech settings.',
  'speechError.not-allowed': 'The browser blocked playback. Press play again.',
  'speechError.language-unavailable':
    'This device has no Korean voice. Install one in your system settings.',
  'speechError.voice-unavailable':
    'The selected voice isn’t available. Please choose another voice.',
  'speechError.synthesis-unavailable': 'This device can’t synthesize speech right now.',
  'speechError.failed': 'Reading failed, please try again.',

  // 編輯器
  editArticle: 'Edit article',
  addMethod: 'How to add',
  tabPaste: 'Paste article',
  tabAi: 'Write with AI',
  title: 'Title',
  titlePlaceholder: 'e.g. 제 하루 (leave empty to use the AI’s title)',
  body: 'Korean text',
  importTxt: 'Import .txt file',
  bodyPlaceholder: 'Paste a Korean article, or the AI’s whole reply (“제목: …” becomes the title)',
  fileImported: 'Imported “{name}”.',
  fileTruncated: 'Imported “{name}”; text beyond {max} characters was left out.',
  fileFailed: 'Couldn’t read this file. Make sure it is a plain-text (.txt) file.',
  splitRules:
    'Splitting: periods, question marks, exclamation marks and line breaks end a sentence; periods inside quotes, decimals (4.5) and list numbers (1.) don’t. To force a split, add a line break.',
  willSplit: 'Will be split into {n} sentences',
  firstSentence: '; first: {s}',
  cancel: 'Cancel',
  save: 'Save',

  // AI 指令
  copied:
    'Copied. Paste it into ChatGPT, Claude or another AI tool, then come back and paste the article.',
  copyFailed: 'Couldn’t copy automatically — all text is selected, please copy it manually.',
  topikLevel: 'TOPIK level',
  levelN: 'Level {n}',
  articleType: 'Article type',
  customType: 'Custom article type',
  customTypePlaceholder: 'e.g. a recipe, a movie review, a K-pop introduction',
  topic: 'Topic (optional, any language)',
  topicPlaceholder: 'e.g. first visit to a doctor in Korea, a picnic by the Han River',
  length: 'Length',
  register: 'Speech style',
  promptOut: 'Generated prompt (you can add your own requests in the AI tool)',
  aiDone: 'AI is done — paste the article →',
  copyPrompt: 'Copy prompt',

  // 備份
  copiedClipboard: 'Copied to clipboard.',
  importedN: 'Imported {n} articles.',
  badJson: 'Invalid format. Expected JSON like [{"title":"…","body":"…"}].',
  backupStorageFail:
    'This browser can’t save data — articles will be lost on reload. Copy the backup below first.',
  backupHint:
    'Articles are stored only in this browser. Copy the text below to keep it somewhere safe; to restore, paste a backup back here and click “Import” — it is added as new articles.',
  backupContent: 'Backup (JSON)',
  close: 'Close',
  import: 'Import',
  copy: 'Copy',
  madeBy: 'Made by {name}',

  // 加到主畫面
  installMobile: 'Add to Home Screen',
  installDesktop: 'Install app',
  installWhy:
    'Open Korean Shadowing from your home screen like an app — full screen, one tap away. On iPhone, your articles also won’t be cleared after 7 days without a visit.',
  installIos1: 'Tap the Share button {share}. In newer Safari it may be inside the “⋯” menu.',
  installIos2: 'Scroll down and tap “Add to Home Screen”.',
  installIos3: 'Tap “Add” in the top-right corner.',
  installAndroid1: 'Open the browser menu (⋮ in the top-right corner).',
  installAndroid2: 'Tap “Add to Home screen” or “Install app”.',
  installAndroid3: 'Confirm, and the icon appears on your home screen.',
  installInApp:
    'You’re in an app’s built-in browser (such as LINE or Instagram), which can’t add pages to the home screen. Open the menu, choose “Open in browser” (Safari or Chrome), then tap this button again.',

  // 發音規則說明頁
  pronGuide: 'Korean pronunciation rules',
  backToReader: 'Back to the reader',
  contents: 'Contents',
  pronGuideIntro: [
    'Korean is often not pronounced the way it is written: a letter’s sound changes depending on the letters around it. This page sums up the official Standard Pronunciation rules (표준 발음법) with examples. Tap ▶ to hear a word with your device’s voice.',
    'Rules labelled “Marked automatically” are the ones the reader shows when you hover over or tap a word. The others depend on a word’s meaning or origin, so they have to be learned word by word.',
  ],
  autoMark: 'Marked automatically',
  noAutoMark: 'Learn word by word',
  playWord: 'Play {w}',
  notPron: 'not [{p}]',
  pronGuideNote:
    'Long-vowel marks (ː) are left out. When pronunciations are separated by “/”, all of them are standard and the first is the main one. Meanings are short glosses.',
  pronGuideSource:
    'Source: “Standard Pronunciation” (표준 발음법), Part 2 of the Korean Standard Language Regulations (Ministry of Education Notice No. 88-2, 1988).',
  readOriginal: 'Read the original (Korean)',

  // 說明
  help: 'Help',
  localNote: 'Your articles are saved only in this browser.',
  remindCount: 'You now have {n} articles, saved only in this browser.',
  remindTime: 'It’s been over 30 days since your last backup.',
  remindAction: 'Copy a backup so you don’t lose them.',
  remindLater: 'Later',
  remindNow: 'Back up now',
  helpMore: 'Learn more',
  helpSections: [
    {
      h: 'Where are my articles saved?',
      p: [
        'Only in this browser on this device (browser local storage). This site doesn’t upload or back up your articles (Translate and online voices do send text out — see Privacy), and there is no account — so articles won’t appear on your other devices or in other browsers.',
        'Clearing browsing data, using private/incognito mode, or the browser freeing up space can delete them. Safari may also clear a site’s data if you haven’t visited for about 7 days.',
        'On a phone, use the “Add to Home Screen” button at the top of the page (on iPhone/iPad: Share → “Add to Home Screen”) and open the site from there: it then runs like an app, and its data isn’t cleared after 7 days. The site also asks the browser not to clear its data automatically (the browser decides).',
        'To keep your articles safe, use “Backup / restore” in the sidebar and store the copied text somewhere else (notes app, email, cloud drive).',
      ],
    },
    {
      h: 'Translation',
      p: [
        'When you turn on “Translate”, the article title, each sentence and any word you hover or tap are sent to Google Translate. The setting is remembered, so it stays on until you turn it off. Results are cached in this browser so the same text usually isn’t sent twice; deleting an article doesn’t clear its cached translations.',
        'This uses Google Translate’s free web service, not an official paid API, so it may be temporarily unavailable if there are too many requests. Machine translation can be wrong — use it as a hint.',
      ],
    },
    {
      h: 'Voices',
      p: [
        'Reading uses the speech voices built into your device and browser, so the voice differs between devices. The site picks the best Korean voice it finds; you can change it in Playback settings.',
        'For a more natural voice: on a computer, try Microsoft Edge; on iPhone or Mac, download a Korean “Enhanced” or “Premium” voice in Spoken Content settings.',
      ],
    },
    {
      h: 'Pronunciation marks',
      p: [
        'Pronunciation changes are worked out automatically from the standard pronunciation rules. Some exceptions depend on word meaning or Sino-Korean origin (e.g. 한여름 [한녀름], 물가 [물까]) and may be shown incorrectly.',
      ],
      link: { href: 'pronunciation.html', text: 'See all pronunciation rules with examples →' },
    },
    {
      h: 'Write with AI',
      p: [
        'This site doesn’t connect to any AI. It only builds a prompt for you to copy into ChatGPT, Claude or another tool. AI-written articles can contain mistakes — check anything that matters.',
      ],
    },
    {
      h: 'Privacy',
      p: [
        'No sign-up and no ads, and the site’s creator can’t see your articles. Data goes to other companies in these cases:',
        'Translation: while “Translate” is on, article titles, sentences and the words you look up are sent to Google Translate.',
        'Online voices: some voices (such as Edge’s “Online” voices and Chrome’s “Google” voices) create speech over the internet, so the sentences being read are sent to the voice provider. The site picks these first when available; to avoid this, choose a voice built into your device in Playback settings.',
        'Visit statistics: Cloudflare Web Analytics is used to see how the site is used, such as pages viewed, referring site, browser type, country and loading speed. It doesn’t use cookies, and your article text isn’t included.',
        'Hosting: the site is hosted on GitHub Pages and delivered through Cloudflare, which process connection data such as your IP address.',
      ],
    },
  ],

  // 發音規則
  rules: {
    liaison: 'Liaison',
    coda: 'Final consonant',
    cluster: 'Double final',
    nasal: 'Nasalization',
    lNasal: 'ㄹ nasalization',
    liquid: 'Liquidization',
    tense: 'Tensification',
    aspirate: 'Aspiration',
    hDrop: 'ㅎ dropping',
    palatal: 'Palatalization',
    vowel: 'Vowel change',
  },
  notes: {
    liaison: 'A final consonant moves to the next syllable when it starts with a vowel',
    coda: 'Final consonants are pronounced as one of 7 sounds: ㄱㄴㄷㄹㅁㅂㅇ',
    cluster: 'Only one consonant of a double final is pronounced',
    nasal: 'Final ㄱㄷㅂ before ㄴㅁ becomes ㅇㄴㅁ',
    lNasal: 'ㄹ after ㅁㅇㄱㄷㅂ is pronounced ㄴ',
    liquid: 'ㄴ next to ㄹ is pronounced ㄹ',
    tense: 'ㄱㄷㅂㅅㅈ after a final ㄱㄷㅂ become tense',
    aspirate: 'ㅎ next to ㄱㄷㅂㅈ merges into aspirated ㅋㅌㅍㅊ',
    hDrop: 'Final ㅎ is silent before a vowel or ㄴ',
    palatal: 'ㄷ, ㅌ before 이 are pronounced ㅈ, ㅊ',
    vowel: '',
    hS: 'Final ㅎ before ㅅ: ㅅ becomes ㅆ',
    hN: 'Final ㅎ before ㄴ is pronounced ㄴ',
    stemTense: 'ㄱㄷㅅㅈ after a verb stem’s double final become tense',
    lTense: '거, 수, 것, 게… after -ㄹ become tense',
    ui: 'ㅢ after a consonant is pronounced ㅣ',
    yeo: 'ㅕ after ㅈㅉㅊ is pronounced ㅓ',
  },
};

const zh = {
  loading: '載入中…',
  untitled: '未命名文章',
  articles: '文章',
  storageFail:
    '這個瀏覽器無法儲存資料，重新整理後新增的文章會消失。請先用左側的「備份／還原文章」複製一份備份。',
  langLabel: '語言',
  themeToLight: '切換成淺色模式',
  themeToDark: '切換成深色模式',
  themeLight: '淺色模式',
  themeDark: '深色模式',

  articleList: '文章列表',
  newArticle: '新增文章',
  sentencesCount: '{n} 句',
  backup: '備份／還原文章',

  emptyNoArticle: '還沒有文章。按左側的「新增文章」，貼上一段韓文就能開始逐句朗讀。',
  emptyArticle: '這篇文章沒有內容，按「編輯」補上韓文。',
  meta: '共 {n} 句・{c} 字',
  sample: '・範例文章',
  translate: '翻譯',
  translateMark: '中',
  translateTitle: '顯示中文翻譯（Google 翻譯）',
  edit: '編輯',
  delete: '刪除',
  confirmDelete: '確定刪除？',
  trFailed: '連不上 Google 翻譯（可能沒有網路，或請求太頻繁被暫時限制）。',
  retry: '重試',
  translating: '翻譯中…',
  openInGoogle: '在 Google 翻譯開啟',
  playOne: '只朗讀第 {n} 句',
  playThis: '只朗讀這一句',
  pause: '暫停',
  yourTurn: '換你跟讀',

  wordTrFailed: '翻譯失敗，請稍後再試',
  pronSame: '發音和拼寫相同',
  crossWord: '（跨詞）',

  playerLabel: '播放控制',
  prev: '上一句',
  prevTitle: '上一句（←）',
  next: '下一句',
  nextTitle: '下一句（→）',
  playAll: '播放全部',
  playAllTitle: '播放全部（空白鍵）',
  pauseTitle: '暫停（空白鍵）',
  progress: '第 {cur} / {total} 句',
  statusTurn: '換你跟讀',
  statusPlaying: '朗讀中',
  statusPaused: '已暫停',
  statusIdle: '待播放',
  shadow: '跟讀',
  shadowTitle: '跟讀模式：每句唸完後，依句子長度停一段時間讓你跟著唸',
  speed: '語速',
  settings: '播放設定',
  repeat: '單句重複（點句子播放時一直重複那句）',
  listenMode: '聽力模式（先遮住還沒聽到的句子）',
  pronHints: '顯示單字發音變化（滑鼠滑過、手機點一下）',
  gap: '句間停頓',
  gapAuto: '（跟讀模式依句長自動決定）',
  gap0: '不停頓',
  gapN: '停 {n} 秒',
  rate: '語速 {r}×',
  voice: '語音',
  voiceAuto: '自動',
  voiceNone: '（找不到韓文語音）',
  voiceHQ: '・高品質',
  voiceBasic:
    '目前只找到基本語音，聽起來會比較機械，這是裝置語音的上限。想更自然：電腦用 Edge 瀏覽器（通常有 Microsoft 的 Online (Natural) 韓文語音）；iPhone、Mac 到系統的「朗讀內容」語音設定，下載韓文的 Enhanced 或 Premium 語音。裝好後重新整理頁面，網站會自動改用。',
  shortcuts: '快速鍵：空白鍵播放／暫停，← → 切換上下一句。',
  noSpeech: '這個瀏覽器不支援語音朗讀，請改用 Chrome、Edge 或 Safari。',
  noKoreanVoice: '找不到韓文語音，朗讀可能是無聲或用錯誤的語言唸。請在系統語音設定安裝韓文語音。',
  'speechError.not-allowed': '瀏覽器擋住了播放，請再按一次播放鍵。',
  'speechError.language-unavailable': '這個裝置沒有韓文語音，請到系統設定安裝韓文語音。',
  'speechError.voice-unavailable': '選擇的語音無法使用，請改選其他語音。',
  'speechError.synthesis-unavailable': '這個裝置目前無法合成語音。',
  'speechError.failed': '朗讀失敗，請再試一次。',

  editArticle: '編輯文章',
  addMethod: '新增方式',
  tabPaste: '貼上文章',
  tabAi: '用 AI 寫文章',
  title: '標題',
  titlePlaceholder: '例如：제 하루（留空會自動抓 AI 給的標題）',
  body: '韓文內容',
  importTxt: '從 .txt 檔匯入',
  bodyPlaceholder: '貼上韓文文章，或 AI 生成的整段結果（「제목: …」會自動變成標題）',
  fileImported: '已匯入「{name}」。',
  fileTruncated: '已匯入「{name}」，超過 {max} 字的部分沒有放進來。',
  fileFailed: '讀不到這個檔案，請確認是純文字（.txt）檔。',
  splitRules:
    '斷句規則：句號、問號、驚嘆號與換行都會斷句；引號裡的句號、小數點（4.5）、清單編號（1.）不會。想強制拆開，直接換行。',
  willSplit: '目前會切成 {n} 句',
  firstSentence: '，第一句：{s}',
  cancel: '取消',
  save: '儲存',

  copied: '已複製提示詞。貼到 ChatGPT、Claude 等 AI 工具，拿到文章後再回來貼上。',
  copyFailed: '無法自動複製，已選取全部文字，請手動複製。',
  topikLevel: 'TOPIK 程度',
  levelN: '{n} 級',
  articleType: '文章類型',
  customType: '自訂文章類型',
  customTypePlaceholder: '例如：料理食譜、電影心得、K-pop 介紹',
  topic: '主題（選填，可寫中文或韓文）',
  topicPlaceholder: '例如：第一次在韓國看醫生、週末去漢江野餐',
  length: '長度',
  register: '語體',
  promptOut: '產生的提示詞（貼到 AI 工具後，也可以再自己補充要求）',
  aiDone: 'AI 寫好了，貼上文章 →',
  copyPrompt: '複製提示詞',

  copiedClipboard: '已複製到剪貼簿。',
  importedN: '已匯入 {n} 篇文章。',
  badJson: '格式不正確。需要像 [{"title":"…","body":"…"}] 這樣的 JSON。',
  backupStorageFail: '這個瀏覽器無法儲存資料，重新整理後文章會消失。請先複製下面的備份。',
  backupHint:
    '文章只存在這個瀏覽器裡。請複製下面的內容另外存起來；要還原時，把備份貼回來再按「匯入」，會新增成新的文章。',
  backupContent: '備份內容（JSON）',
  close: '關閉',
  import: '匯入',
  copy: '複製',
  madeBy: '由 {name} 製作',

  installMobile: '加到主畫面',
  installDesktop: '安裝 App',
  installWhy:
    '加到主畫面後，就能像 App 一樣從主畫面一鍵打開，而且是全螢幕。在 iPhone 上，文章也不會因為 7 天沒造訪而被清掉。',
  installIos1: '點「分享」按鈕 {share}。新版 Safari 可能要先點「⋯」才會看到。',
  installIos2: '往下滑，點「加入主畫面」。',
  installIos3: '點右上角的「新增」。',
  installAndroid1: '點瀏覽器右上角的選單（⋮）。',
  installAndroid2: '點「加到主畫面」或「安裝應用程式」。',
  installAndroid3: '確認後，主畫面就會出現圖示。',
  installInApp:
    '你現在是在 App 內建的瀏覽器（例如 LINE、Instagram），沒辦法加到主畫面。請先點選單，選「用瀏覽器開啟」（Safari 或 Chrome），再按一次這個按鈕。',

  pronGuide: '韓文發音規則',
  backToReader: '回到朗讀',
  contents: '目錄',
  pronGuideIntro: [
    '韓文常常不是照字面唸：同一個字母會因為前後的字而改變讀音。這一頁整理了韓國《標準發音法》（표준 발음법）的規則和例詞。按 ▶ 可以用裝置的語音聽聽看。',
    '標著「網站會自動標註」的規則，就是在朗讀頁滑過或點選單字時會顯示的那些。其他規則要看詞義或詞源，只能一個詞一個詞記。',
  ],
  autoMark: '網站會自動標註',
  noAutoMark: '需要逐詞記憶',
  playWord: '播放 {w}',
  notPron: '不是 [{p}]',
  pronGuideNote:
    '省略了長音符號（ː）。用「/」分開的發音都是標準發音，第一個是原則。中文意思只是簡單的對照。',
  pronGuideSource:
    '資料來源：韓國《標準語規定》第二部〈標準發音法〉（표준 발음법，文教部告示第 88-2 號，1988 年）。',
  readOriginal: '閱讀原文（韓文）',

  help: '說明',
  localNote: '文章只會存在這個瀏覽器裡。',
  remindCount: '你已經有 {n} 篇文章，都只存在這個瀏覽器裡。',
  remindTime: '距離上次備份已經超過 30 天。',
  remindAction: '建議複製一份備份，以免文章遺失。',
  remindLater: '稍後再說',
  remindNow: '立即備份',
  helpMore: '了解更多',
  helpSections: [
    {
      h: '文章存在哪裡？',
      p: [
        '只存在這台裝置的這個瀏覽器裡（瀏覽器的本機儲存空間），網站不會上傳或備份你的文章（使用翻譯和線上語音時會傳送文字，請見下方「隱私」），也沒有帳號，所以換裝置或換瀏覽器都看不到。',
        '清除瀏覽資料、使用無痕模式，或瀏覽器自動清理空間時，文章可能會被刪除。Safari 在大約 7 天沒有造訪網站時，也可能清掉網站資料。',
        '在手機上，可以按頁面上方的「加到主畫面」按鈕（iPhone／iPad 是點「分享」→「加入主畫面」），之後從主畫面開啟，就會像 App 一樣執行，資料不會因為 7 天沒造訪被清掉。網站也會請瀏覽器不要自動清理資料（是否同意由瀏覽器決定）。',
        '重要的文章請用左側的「備份／還原文章」複製一份，另外存在記事本、Email 或雲端硬碟。',
      ],
    },
    {
      h: '翻譯',
      p: [
        '打開「翻譯」後，文章標題、每一句，以及滑過或點選的單字，都會傳送到 Google 翻譯。網站會記住這個設定，直到你關閉為止。翻譯結果會暫存在這個瀏覽器，同樣的內容通常不會重複傳送；刪除文章時，已暫存的翻譯不會一起清掉。',
        '這裡用的是 Google 翻譯的免費網頁服務，不是官方付費 API，請求太多時可能暫時無法使用。機器翻譯不一定正確，請當作參考。',
      ],
    },
    {
      h: '語音',
      p: [
        '朗讀使用裝置和瀏覽器內建的語音，所以不同裝置聽起來會不一樣。網站會自動挑選找到的最佳韓文語音，也可以在「播放設定」自己選。',
        '想要更自然的聲音：電腦可以改用 Microsoft Edge；iPhone、Mac 可以到系統的「朗讀內容」設定，下載韓文的 Enhanced 或 Premium 語音。',
      ],
    },
    {
      h: '發音標註',
      p: [
        '發音變化是依照標準發音規則自動判斷的。少數例外要看詞義或是否為漢字詞（例如 한여름 [한녀름]、물가 [물까]），可能會標錯。',
      ],
      link: { href: 'pronunciation.html', text: '查看全部發音規則和例詞 →' },
    },
    {
      h: '用 AI 寫文章',
      p: [
        '這個網站不會連到任何 AI，只會幫你產生提示詞，讓你複製到 ChatGPT、Claude 等工具使用。AI 寫的文章可能有錯，重要的內容請自行確認。',
      ],
    },
    {
      h: '隱私',
      p: [
        '不需要註冊，沒有廣告，網站作者也看不到你的文章。以下情況會把資料傳給其他公司：',
        '翻譯：打開「翻譯」時，文章標題、句子和你查的單字會傳送到 Google 翻譯。',
        '線上語音：有些語音（例如 Edge 的「Online」語音、Chrome 的「Google」語音）需要透過網路產生，朗讀的句子會傳送給語音供應商。有這類語音時，網站會優先選用；如果不想傳送，可以在「播放設定」改選裝置內建的語音。',
        '流量統計：網站使用 Cloudflare Web Analytics 了解使用情況，例如瀏覽的頁面、來源網站、瀏覽器類型、國家和載入速度。它不使用 Cookie，也不包含你的文章內容。',
        '網站主機：網站放在 GitHub Pages，並經由 Cloudflare 傳送，兩者會處理 IP 位址等連線資料。',
      ],
    },
  ],

  rules: {
    liaison: '連音',
    coda: '收尾音代表音',
    cluster: '雙收尾音簡化',
    nasal: '鼻音化',
    lNasal: 'ㄹ鼻音化',
    liquid: '流音化',
    tense: '硬音化',
    aspirate: '激音化',
    hDrop: 'ㅎ脫落',
    palatal: '口蓋音化',
    vowel: '母音簡化',
  },
  notes: {
    liaison: '收尾音後面接母音，移到下一個字的初聲',
    coda: '收尾音只唸 ㄱㄴㄷㄹㅁㅂㅇ 七個代表音',
    cluster: '雙收尾音只唸其中一個',
    nasal: 'ㄱㄷㅂ 收尾遇到 ㄴㅁ，變成 ㅇㄴㅁ',
    lNasal: 'ㄹ 接在 ㅁㅇㄱㄷㅂ 後面，唸成 ㄴ',
    liquid: 'ㄴ 和 ㄹ 相鄰，都唸成 ㄹ',
    tense: 'ㄱㄷㅂ 收尾後面的 ㄱㄷㅂㅅㅈ 唸成硬音',
    aspirate: 'ㅎ 和 ㄱㄷㅂㅈ 相遇，合成送氣音 ㅋㅌㅍㅊ',
    hDrop: '收尾 ㅎ 遇到母音或 ㄴ，不發音',
    palatal: 'ㄷ、ㅌ 遇到 이，唸成 ㅈ、ㅊ',
    vowel: '',
    hS: '收尾 ㅎ 遇到 ㅅ，ㅅ 唸成 ㅆ',
    hN: '收尾 ㅎ 遇到 ㄴ，唸成 ㄴ',
    stemTense: '詞幹雙收尾音後面的 ㄱㄷㅅㅈ 唸成硬音',
    lTense: '-ㄹ 後面的 거、수、것、게… 唸成硬音',
    ui: '子音後面的 ㅢ 唸成 ㅣ',
    yeo: 'ㅈㅉㅊ 後面的 ㅕ 唸成 ㅓ',
  },
};

const MESSAGES = { en, zh };

function format(template, vars) {
  if (!vars) return template;
  const parts = template.split(/\{(\w+)\}/);
  const out = parts.map((p, i) => (i % 2 ? (vars[p] ?? `{${p}}`) : p));
  return out.some((x) => typeof x === 'object')
    ? out.map((x, i) => createElement(Fragment, { key: i }, x))
    : out.join('');
}

export function initialLang() {
  try {
    const v = localStorage.getItem(LANG_KEY);
    if (v === 'en' || v === 'zh') return v;
  } catch {
    /* ignore */
  }
  return 'en';
}

/** 取得某個語言的 t()：'rules.nasal' 這種有點的 key 會到子物件裡找，找不到就退回英文。 */
export function makeT(lang) {
  const m = MESSAGES[lang] ?? en;
  return (key, vars) => {
    const [group, sub] = key.split('.');
    const v =
      sub !== undefined && m[group]?.[sub] !== undefined
        ? m[group][sub]
        : (m[key] ?? en[key] ?? key);
    return typeof v === 'string' ? format(v, vars) : v;
  };
}

export const LangContext = createContext(null);

export const useI18n = () => useContext(LangContext);
