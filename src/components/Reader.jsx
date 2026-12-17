import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSentenceTranslations } from '../hooks/useTranslations.js';
import { TRANSLATE_TARGET, useI18n } from '../i18n.js';
import { googleTranslateUrl } from '../lib/googleTranslate.js';
import { pronounce } from '../lib/pronounce.js';
import { EditIcon, PauseIcon, PlayIcon, TrashIcon } from './Icons.jsx';
import PronTip from './PronTip.jsx';

export default function Reader({
  article,
  sentences,
  speech,
  settings,
  onSettings,
  onEdit,
  onDelete,
}) {
  const { t, lang } = useI18n();
  const target = TRANSLATE_TARGET[lang]; // 翻譯成目前的介面語言
  const rows = useRef([]);
  const [confirmId, setConfirmId] = useState(null); // 正在確認刪除的文章；換文章後自然失效
  const confirming = confirmId !== null && confirmId === article?.id;
  const [tip, setTip] = useState(null); // { key, word, sentence, rect }
  const pointer = useRef('mouse'); // 最近一次按下的是滑鼠還是手指
  const hints = settings.pronHints;
  const showTr = settings.showTranslation;
  const wordsOn = hints || showTr; // 單字可以滑過／點：發音或翻譯有一個開著就要
  const words = useMemo(
    () => (wordsOn ? sentences.map((s) => pronounce(s.text)) : null),
    [wordsOn, sentences],
  );
  const tr = useSentenceTranslations(sentences, showTr, target);
  const title = article?.title;
  const titleItems = useMemo(() => (title ? [{ text: title }] : []), [title]);
  const titleTr = useSentenceTranslations(titleItems, showTr, target);

  // 捲動時提示框位置會跑掉，直接收起來；手機上點單字以外的地方也收起來
  useEffect(() => {
    if (!tip) return;
    const hide = () => setTip(null);
    const tapAway = (e) => {
      if (!e.target.closest?.('.w')) setTip(null);
    };
    window.addEventListener('scroll', hide, true);
    window.addEventListener('resize', hide);
    document.addEventListener('pointerdown', tapAway);
    return () => {
      window.removeEventListener('scroll', hide, true);
      window.removeEventListener('resize', hide);
      document.removeEventListener('pointerdown', tapAway);
    };
  }, [tip]);

  const show = (key, word, sentence, el) =>
    setTip({ key, word, sentence, rect: el.getBoundingClientRect() });

  const toggleTranslation = () => onSettings({ ...settings, showTranslation: !showTr });

  // 朗讀中讓目前這句保持在畫面中央
  useEffect(() => {
    if (speech.status !== 'playing') return;
    const el = rows.current[speech.index];
    if (!el) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
  }, [speech.index, speech.status]);

  if (!article) {
    return (
      <div className="empty">
        <p>{t('emptyNoArticle')}</p>
      </div>
    );
  }

  const chars = sentences.reduce((n, s) => n + s.text.length, 0);

  return (
    <article className="reader">
      <header className="reader-head">
        <div>
          <h2 lang="ko">{article.title}</h2>
          {showTr && titleTr.items[0]?.zh && <p className="title-zh">{titleTr.items[0].zh}</p>}
          <p className="meta">
            {t('meta', { n: sentences.length, c: chars })}
            {article.sample ? t('sample') : ''}
          </p>
        </div>
        <div className="reader-actions">
          <button
            type="button"
            className="btn ghost toggle"
            aria-pressed={showTr}
            onClick={toggleTranslation}
            title={t('translateTitle')}
          >
            <span className="tr-mark" aria-hidden="true">
              {t('translateMark')}
            </span>
            {t('translate')}
          </button>
          <button type="button" className="btn ghost" onClick={onEdit}>
            <EditIcon width={16} height={16} /> {t('edit')}
          </button>
          {confirming ? (
            <button
              type="button"
              className="btn danger"
              onClick={onDelete}
              onBlur={() => setConfirmId(null)}
              autoFocus
            >
              {t('confirmDelete')}
            </button>
          ) : (
            <button type="button" className="btn ghost" onClick={() => setConfirmId(article.id)}>
              <TrashIcon width={16} height={16} /> {t('delete')}
            </button>
          )}
        </div>
      </header>

      {showTr && tr.failed && (
        <div className="tr-notice" role="status">
          <p>{t('trFailed')}</p>
          <button type="button" className="btn" onClick={tr.retry}>
            {t('retry')}
          </button>
        </div>
      )}

      {sentences.length === 0 ? (
        <p className="empty-note">{t('emptyArticle')}</p>
      ) : (
        <ol className={`sentences${wordsOn ? ' hints' : ''}`} lang="ko">
          {sentences.map((s, i) => {
            const active = i === speech.index;
            const hidden = settings.listenMode && i > speech.index;
            return (
              <li
                key={s.id}
                ref={(el) => (rows.current[i] = el)}
                className={`sent${active ? ' active' : ''}${hidden ? ' hidden' : ''}`}
                aria-current={active ? 'true' : undefined}
                onClick={() => {
                  // 選取文字（查單字）時不要觸發播放
                  if (window.getSelection?.()?.toString()) return;
                  speech.playOne(i);
                }}
              >
                <span className="no" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  className={`say${active && speech.status === 'playing' ? ' on' : ''}`}
                  aria-label={
                    active && speech.status === 'playing' ? t('pause') : t('playOne', { n: i + 1 })
                  }
                  title={active && speech.status === 'playing' ? t('pause') : t('playThis')}
                  disabled={!speech.supported}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (active && speech.status === 'playing') speech.pause();
                    else speech.playOne(i);
                  }}
                >
                  {active && speech.status === 'playing' ? (
                    <PauseIcon width={14} height={14} />
                  ) : (
                    <PlayIcon width={14} height={14} />
                  )}
                </button>
                {speech.wait?.index === i && (
                  <div className="shadow-cue" role="status">
                    <span>{t('yourTurn')}</span>
                    <span className="shadow-bar" aria-hidden="true">
                      <span
                        key={speech.wait.id}
                        style={{ animationDuration: `${speech.wait.ms}ms` }}
                      />
                    </span>
                  </div>
                )}
                <span className="txt">
                  {words && !hidden
                    ? words[i].map((w, j) =>
                        w.hangul ? (
                          <span
                            key={j}
                            className={`w${tip?.key === `${i}-${j}` ? ' on' : ''}`}
                            onPointerDown={(e) => (pointer.current = e.pointerType)}
                            onPointerEnter={(e) => {
                              // 只有滑鼠用滑過；手指點擊交給 onClick
                              if (e.pointerType === 'mouse')
                                show(`${i}-${j}`, w, s.text, e.currentTarget);
                            }}
                            onPointerLeave={(e) => e.pointerType === 'mouse' && setTip(null)}
                            onClick={(e) => {
                              if (pointer.current === 'mouse') return; // 滑鼠點單字：照舊播放這句
                              // 手機：點單字顯示／收起發音，不播放（播放用句首的 ▶）
                              e.stopPropagation();
                              const key = `${i}-${j}`;
                              if (tip?.key === key) setTip(null);
                              else show(key, w, s.text, e.currentTarget);
                            }}
                          >
                            {w.text}
                          </span>
                        ) : (
                          w.text
                        ),
                      )
                    : s.text}
                </span>
                {showTr && (
                  <p className="tr" lang={lang === 'zh' ? 'zh-Hant' : 'en'}>
                    {tr.items[i].zh ??
                      (tr.items[i].failed ? (
                        <a
                          href={googleTranslateUrl(s.text, target)}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {t('openInGoogle')}
                        </a>
                      ) : (
                        t('translating')
                      ))}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      )}
      {tip && <PronTip word={tip.word} rect={tip.rect} showPron={hints} showMeaning={showTr} />}
    </article>
  );
}
