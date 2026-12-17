import React, { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n.js';
import { parseArticle } from '../lib/articleText.js';
import { splitSentences } from '../lib/splitSentences.js';
import PromptBuilder from './PromptBuilder.jsx';

const MAX_CHARS = 20000;

export default function ArticleEditor({ initial, onSave, onCancel }) {
  const { t } = useI18n();
  const [title, setTitle] = useState(initial.title);
  const [body, setBody] = useState(initial.body);
  const [tab, setTab] = useState('paste'); // paste | ai（只有新增時有分頁）
  const [fileMsg, setFileMsg] = useState('');
  const first = useRef(null);
  const bodyRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    first.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onCancel();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCancel]);

  // 放進一整篇文字：抓出「제목: …」或 # 標題、去掉 Markdown 符號
  const fill = (text, fallbackTitle = '') => {
    const p = parseArticle(text);
    setBody(p.body.slice(0, MAX_CHARS));
    if (!title.trim()) setTitle((p.title || fallbackTitle).slice(0, 80));
    return p;
  };

  const onPaste = (e) => {
    if (body.trim()) return; // 已經有內容就照一般貼上
    const text = e.clipboardData?.getData('text');
    if (!text) return;
    e.preventDefault();
    fill(text);
  };

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const p = fill(text, file.name.replace(/\.[^.]+$/, ''));
      setFileMsg(
        p.body.length > MAX_CHARS
          ? t('fileTruncated', { name: file.name, max: MAX_CHARS.toLocaleString() })
          : t('fileImported', { name: file.name }),
      );
    } catch {
      setFileMsg(t('fileFailed'));
    }
  };

  const sentences = splitSentences(body);
  const canSave = sentences.length > 0;

  const submit = (e) => {
    e.preventDefault();
    if (tab !== 'paste' || !canSave) return; // AI 分頁裡按 Enter 不要存檔
    // 手動打字的「제목: …」也在儲存時整理
    const p = parseArticle(body);
    const finalTitle = title.trim() || p.title || t('untitled');
    onSave({ title: finalTitle, body: p.title || p.body !== body.trim() ? p.body : body });
  };

  const tabs = initial.isNew;

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
      <form
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="editor-title"
        onSubmit={submit}
      >
        <h2 id="editor-title">{initial.isNew ? t('newArticle') : t('editArticle')}</h2>

        {tabs && (
          <div className="tabs" role="tablist" aria-label={t('addMethod')}>
            <button
              type="button"
              role="tab"
              id="tab-paste"
              aria-selected={tab === 'paste'}
              aria-controls="panel-paste"
              onClick={() => setTab('paste')}
            >
              {t('tabPaste')}
            </button>
            <button
              type="button"
              role="tab"
              id="tab-ai"
              aria-selected={tab === 'ai'}
              aria-controls="panel-ai"
              onClick={() => setTab('ai')}
            >
              {t('tabAi')}
            </button>
          </div>
        )}

        {tab === 'ai' ? (
          <div id="panel-ai" role="tabpanel" aria-labelledby="tab-ai">
            <PromptBuilder
              onDone={() => {
                setTab('paste');
                setTimeout(() => bodyRef.current?.focus(), 0);
              }}
            />
          </div>
        ) : (
          <div
            id="panel-paste"
            role={tabs ? 'tabpanel' : undefined}
            aria-labelledby={tabs ? 'tab-paste' : undefined}
          >
            <label className="field stack" htmlFor="article-title">
              <span>{t('title')}</span>
              <input
                id="article-title"
                ref={first}
                type="text"
                value={title}
                maxLength={80}
                placeholder={t('titlePlaceholder')}
                onChange={(e) => setTitle(e.target.value)}
              />
            </label>

            <label className="field stack" htmlFor="article-body">
              <span className="field-head">
                {t('body')}
                <button type="button" className="link-btn" onClick={() => fileRef.current?.click()}>
                  {t('importTxt')}
                </button>
              </span>
              <textarea
                id="article-body"
                ref={bodyRef}
                lang="ko"
                rows={12}
                value={body}
                maxLength={MAX_CHARS}
                placeholder={t('bodyPlaceholder')}
                onChange={(e) => setBody(e.target.value)}
                onPaste={onPaste}
              />
            </label>
            <input ref={fileRef} type="file" accept=".txt,text/plain" hidden onChange={onFile} />
            {fileMsg && (
              <p className="count" role="status">
                {fileMsg}
              </p>
            )}

            <p className="hint">{t('splitRules')}</p>
            <p className="count" aria-live="polite">
              {t('willSplit', { n: <b>{sentences.length}</b> })}
              {sentences.length > 0 &&
                t('firstSentence', { s: <span lang="ko">{sentences[0].text.slice(0, 24)}</span> })}
            </p>

            <div className="dialog-actions">
              <button type="button" className="btn ghost" onClick={onCancel}>
                {t('cancel')}
              </button>
              <button type="submit" className="btn primary" disabled={!canSave}>
                {t('save')}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
