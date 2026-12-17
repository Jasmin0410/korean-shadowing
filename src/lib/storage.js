const ARTICLES_KEY = 'kr-reader:v1:articles';
const SETTINGS_KEY = 'kr-reader:v1:settings';

export const DEFAULT_SETTINGS = {
  rate: 0.9, // 語速
  gap: 0, // 句間停頓（秒）
  repeat: false, // 單句重複
  listenMode: false, // 聽力模式：遮住還沒聽到的句子
  voiceURI: '', // 空字串 = 系統自動選擇
  pronHints: true, // 滑過單字顯示發音變化
  shadowing: false, // 跟讀模式：每句後依長度停頓
  showTranslation: false, // 顯示中文翻譯（句子與單字）
};

// 預設範例文章（TOPIK I 程度）
export const SAMPLE_ARTICLE = {
  id: 'sample-busan',
  sample: true,
  title: '부산 여행',
  body: `지난 주말에 친구하고 부산에 갔어요.
서울역에서 KTX를 탔어요.
부산까지 두 시간 반쯤 걸렸어요.

먼저 해운대 바다에 갔어요.
날씨는 추웠지만 바다가 정말 예뻤어요.
점심에는 돼지국밥을 먹었어요.
국밥이 따뜻하고 맛있었어요.
다음에 또 부산에 가고 싶어요!`,
  createdAt: 0,
};

function read(key) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function write(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

const isArticle = (a) =>
  a && typeof a.id === 'string' && typeof a.title === 'string' && typeof a.body === 'string';

export function loadArticles() {
  const saved = read(ARTICLES_KEY);
  if (Array.isArray(saved)) {
    // 沒被編輯過的舊範例文章（sample: true）換成目前的範例
    const list = saved.filter(isArticle).map((a) => (a.sample ? SAMPLE_ARTICLE : a));
    if (list.length > 0 || saved.length === 0) return list;
  }
  return [SAMPLE_ARTICLE];
}

export const saveArticles = (articles) => write(ARTICLES_KEY, articles);

export function loadSettings() {
  const saved = read(SETTINGS_KEY);
  return { ...DEFAULT_SETTINGS, ...(saved && typeof saved === 'object' ? saved : {}) };
}

export const saveSettings = (settings) => write(SETTINGS_KEY, settings);

const PROMPT_KEY = 'kr-reader:v1:prompt-options';
export const loadPromptOptions = () => {
  const saved = read(PROMPT_KEY);
  return saved && typeof saved === 'object' ? saved : {};
};
export const savePromptOptions = (options) => write(PROMPT_KEY, options);

const BACKUP_KEY = 'kr-reader:v1:backup';
// 備份提醒用的紀錄；第一次讀取時記下開始使用的時間，30 天提醒從這裡算起
export function loadBackupMeta() {
  const saved = read(BACKUP_KEY);
  const meta = saved && typeof saved === 'object' ? saved : {};
  if (!meta.firstSeenAt) {
    meta.firstSeenAt = Date.now();
    write(BACKUP_KEY, meta);
  }
  return meta;
}
export const saveBackupMeta = (meta) => write(BACKUP_KEY, meta);

// 請瀏覽器把這個網站的資料標成「不要自動清理」。
// Chrome／Safari 會自己判斷、不會跳視窗；Firefox 可能會問使用者，所以只在有自己的文章時才呼叫。
export async function requestPersistentStorage() {
  try {
    if (!navigator.storage?.persist) return false;
    if (await navigator.storage.persisted()) return true;
    return await navigator.storage.persist();
  } catch {
    return false;
  }
}

export const newId = () => `a-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
