import React, { useEffect } from 'react';
import LangToggle from './components/LangToggle.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';
import { useI18n } from './i18n.js';
import { GUIDE, SOURCE_URL } from './lib/pronunciationGuide.js';
import { loadSettings } from './lib/storage.js';
import { rankVoices } from './lib/voices.js';

// 用裝置的韓文語音唸一個例詞；語音和語速沿用朗讀頁的設定
function say(text) {
  const synth = window.speechSynthesis;
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined') return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ko-KR';
  const { voiceURI, rate } = loadSettings();
  const voices = synth.getVoices();
  const voice = voices.find((v) => v.voiceURI === voiceURI) ?? rankVoices(voices)[0]?.voice;
  if (voice) u.voice = voice;
  u.rate = rate;
  synth.speak(u);
}

function Example({ ex, lang, t }) {
  const [word, pron, en, zh, wrong] = ex;
  return (
    <li className="ex">
      <button
        type="button"
        className="ex-play"
        onClick={() => say(word)}
        aria-label={t('playWord', { w: word })}
        title={t('playWord', { w: word })}
      >
        ▶
      </button>
      <span className="ex-word" lang="ko">
        {word}
      </span>
      <span className="ex-pron" lang="ko">
        [{pron.split('/').join('] / [')}]
        {wrong && <span className="ex-wrong">{t('notPron', { p: wrong })}</span>}
      </span>
      <span className="ex-mean">{lang === 'zh' ? zh : en}</span>
    </li>
  );
}

/** 韓文發音規則說明頁（pronunciation.html）。內容在 lib/pronunciationGuide.js。 */
export default function PronunciationPage() {
  const { lang, t } = useI18n();
  const pick = (o) => o?.[lang] ?? o?.en;

  useEffect(() => {
    document.title = `${t('pronGuide')} · Korean Shadowing`;
  }, [t]);

  // 內容是 JS 畫出來的，瀏覽器載入時找不到 #nasal 這類錨點；畫好之後自己捲過去一次
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <div className="guide-shell">
      <header className="top">
        <a className="brand brand-link" href="./">
          <img
            className="logo"
            src={`${import.meta.env.BASE_URL}favicon.svg?v=2`}
            alt=""
            width="32"
            height="32"
          />
          Korean Shadowing
        </a>
        <div className="top-actions">
          <LangToggle />
          <ThemeToggle />
        </div>
      </header>

      <main className="guide">
        <a className="back-link" href="./">
          ← {t('backToReader')}
        </a>
        <h1 className="guide-title">{t('pronGuide')}</h1>
        {t('pronGuideIntro').map((p) => (
          <p key={p} className="guide-lead">
            {p}
          </p>
        ))}

        <nav className="guide-toc" aria-label={t('contents')}>
          {GUIDE.map((sec) => (
            <a key={sec.id} href={`#${sec.id}`}>
              {pick(sec.title)}
            </a>
          ))}
        </nav>

        {GUIDE.map((sec) => (
          <section key={sec.id} id={sec.id} className="guide-sec">
            <header className="guide-sec-head">
              <h2>{pick(sec.title)}</h2>
              <span className="guide-art" lang="ko">
                {sec.art}
              </span>
            </header>
            {sec.blocks.map((b, i) => (
              <div key={i} className="guide-block">
                <div className="guide-block-head">
                  {b.h && <h3>{pick(b.h)}</h3>}
                  <span className={`guide-badge${b.auto ? '' : ' manual'}`}>
                    {b.auto ? t('autoMark') : t('noAutoMark')}
                  </span>
                </div>
                {b.text && <p>{pick(b.text)}</p>}
                {b.table && (
                  <table className="guide-table">
                    {b.cols && (
                      <thead>
                        <tr>
                          {pick(b.cols).map((c) => (
                            <th key={c} scope="col">
                              {c}
                            </th>
                          ))}
                        </tr>
                      </thead>
                    )}
                    <tbody lang="ko">
                      {b.table.map(([a, c]) => (
                        <tr key={a}>
                          <th scope="row">{a}</th>
                          <td>{c}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
                {b.examples && (
                  <ul className="ex-list">
                    {b.examples.map((ex) => (
                      <Example key={ex[0]} ex={ex} lang={lang} t={t} />
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        ))}

        <p className="guide-note">{t('pronGuideNote')}</p>
        <p className="guide-note">
          {t('pronGuideSource')}{' '}
          <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">
            {t('readOriginal')}
          </a>
        </p>
      </main>

      <footer className="site-foot">
        <a href="./">Korean Shadowing</a>
        <span aria-hidden="true">·</span>
        <span>{t('madeBy', { name: 'Jasmin' })}</span>
        <span aria-hidden="true">·</span>
        <a href="https://github.com/Jasmin0410" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </footer>
    </div>
  );
}
