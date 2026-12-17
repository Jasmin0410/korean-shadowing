import React, { useEffect, useMemo, useState } from 'react';
import { initialLang, LANG_KEY, LangContext, makeT } from './i18n.js';

/** 提供介面語言（預設英文），選擇存在 localStorage。 */
export default function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t: makeT(lang) }), [lang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}
