import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { TRANSLATE_TARGET, useI18n } from '../i18n.js';
import { cachedTranslation, translate } from '../lib/googleTranslate.js';

// 單字去掉標點再翻："한국어가? → 한국어가
const bare = (w) => w.replace(/[^\p{L}\p{N}]/gu, '');

const MARGIN = 8;

/**
 * 滑過或點單字時的提示框：中文意思＋發音變化。
 * word 來自 pronounce()，rect 是單字的位置；中文意思來自 Google 翻譯。
 */
export default function PronTip({ word, rect, showPron = true, showMeaning = false }) {
  const ref = useRef(null);
  const [pos, setPos] = useState(null);
  const { t, lang } = useI18n();
  const target = TRANSLATE_TARGET[lang];
  const text = bare(word.text);
  const key = `${target}|${text}`;
  const [result, setResult] = useState(null); // { key, zh }；zh 是 null 代表查詢失敗
  // undefined = 查詢中，null = 失敗；換字時舊結果的 key 對不上，自動改用快取或顯示查詢中
  const zh = result?.key === key ? result.zh : cachedTranslation(text, target);

  useEffect(() => {
    if (!showMeaning) return undefined;
    let alive = true;
    translate(text, target).then(
      (r) => alive && setResult({ key, zh: r }),
      () => alive && setResult({ key, zh: null }),
    );
    return () => {
      alive = false;
    };
  }, [key, text, target, showMeaning]);

  // 先量提示框大小，再決定放在單字上方或下方、左右不超出畫面
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const { width, height } = el.getBoundingClientRect();
    const above = rect.top - height - MARGIN >= MARGIN;
    const top = above ? rect.top - height - MARGIN : rect.bottom + MARGIN;
    const center = rect.left + rect.width / 2;
    const left = Math.min(Math.max(center - width / 2, MARGIN), window.innerWidth - width - MARGIN);
    setPos({ top, left });
  }, [word, rect, zh, showPron, showMeaning]);

  const plain = word.changes.length === 0;

  return (
    <div
      ref={ref}
      className="pron-tip"
      role="tooltip"
      style={pos ? { top: pos.top, left: pos.left } : { visibility: 'hidden', top: 0, left: 0 }}
    >
      {showMeaning && (
        <div className="tip-meaning">
          {zh ? (
            <span>{zh}</span>
          ) : zh === null ? (
            <span className="tip-muted">{t('wordTrFailed')}</span>
          ) : (
            <span className="tip-muted">{t('translating')}</span>
          )}
        </div>
      )}
      {showPron && (
        <>
          <p className="pron-main" lang="ko">
            [
            {word.pron
              .split('')
              .map((ch, i) =>
                word.diff[i] ? (
                  <mark key={i}>{ch}</mark>
                ) : (
                  <React.Fragment key={i}>{ch}</React.Fragment>
                ),
              )}
            ]
          </p>
          {plain ? (
            <p className="pron-none">{t('pronSame')}</p>
          ) : (
            <ul className="pron-list">
              {word.changes.map((c, i) => (
                <li key={i}>
                  <span className="pron-rule">{t(`rules.${c.rule}`)}</span>
                  <span className="pron-step" lang="ko">
                    {c.from} → {c.to}
                  </span>
                  {t(`notes.${c.note}`) && (
                    <span className="pron-desc">
                      {t(`notes.${c.note}`)}
                      {c.cross ? t('crossWord') : ''}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
