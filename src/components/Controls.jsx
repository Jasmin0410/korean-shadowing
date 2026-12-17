import React, { useState } from 'react';
import { useI18n } from '../i18n.js';
import { HIGH_QUALITY } from '../lib/voices.js';
import { MicIcon, NextIcon, PauseIcon, PlayIcon, PrevIcon, SlidersIcon } from './Icons.jsx';

const RATES = [0.6, 0.75, 0.9, 1.0];
const GAPS = [0, 1, 2, 3];

export default function Controls({ speech, settings, onSettings, total }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const playing = speech.status === 'playing';
  const pct = total ? ((speech.index + 1) / total) * 100 : 0;
  const set = (patch) => onSettings({ ...settings, ...patch });
  const best = speech.voices[0];

  let notice = '';
  if (!speech.supported) notice = t('noSpeech');
  else if (speech.error) notice = t(`speechError.${speech.error}`);
  else if (speech.voicesLoaded && speech.voices.length === 0) notice = t('noKoreanVoice');

  return (
    <section className="player" aria-label={t('playerLabel')}>
      {notice && (
        <p className="notice" role="status">
          {notice}
        </p>
      )}

      <div className="player-main">
        <div className="transport">
          <button
            type="button"
            className="icon-btn"
            onClick={speech.prev}
            disabled={!total}
            aria-label={t('prev')}
            title={t('prevTitle')}
          >
            <PrevIcon />
          </button>
          <button
            type="button"
            className="play-btn"
            onClick={speech.toggle}
            disabled={!total || !speech.supported}
            aria-label={playing ? t('pause') : t('playAll')}
            title={playing ? t('pauseTitle') : t('playAllTitle')}
          >
            {playing ? <PauseIcon width={26} height={26} /> : <PlayIcon width={26} height={26} />}
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={speech.next}
            disabled={!total}
            aria-label={t('next')}
            title={t('nextTitle')}
          >
            <NextIcon />
          </button>
        </div>

        <div className="progress">
          <div className="progress-text">
            <span>{t('progress', { cur: <b>{total ? speech.index + 1 : 0}</b>, total })}</span>
            <span className="status">
              {speech.wait
                ? t('statusTurn')
                : speech.status === 'playing'
                  ? t('statusPlaying')
                  : speech.status === 'paused'
                    ? t('statusPaused')
                    : t('statusIdle')}
            </span>
          </div>
          <div className="bar" aria-hidden="true">
            <div className="bar-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="tools">
          <button
            type="button"
            className={`shadow-btn${settings.shadowing ? ' on' : ''}`}
            aria-pressed={settings.shadowing}
            disabled={!total || !speech.supported}
            title={t('shadowTitle')}
            onClick={() => {
              const on = !settings.shadowing;
              set({ shadowing: on });
              if (on && speech.status !== 'playing') speech.playAll();
            }}
          >
            <MicIcon width={16} height={16} /> {t('shadow')}
          </button>
          <div className="rates" role="group" aria-label={t('speed')}>
            {RATES.map((r) => (
              <button
                key={r}
                type="button"
                className={`chip${settings.rate === r ? ' on' : ''}`}
                onClick={() => set({ rate: r })}
                aria-pressed={settings.rate === r}
              >
                {r.toFixed(2).replace(/0$/, '')}×
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`icon-btn${open ? ' on' : ''}`}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="player-settings"
            aria-label={t('settings')}
            title={t('settings')}
          >
            <SlidersIcon />
          </button>
        </div>
      </div>

      {open && (
        <div className="settings" id="player-settings">
          <label className="check">
            <input
              type="checkbox"
              checked={settings.repeat}
              onChange={(e) => set({ repeat: e.target.checked })}
            />
            {t('repeat')}
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={settings.listenMode}
              onChange={(e) => set({ listenMode: e.target.checked })}
            />
            {t('listenMode')}
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={settings.pronHints}
              onChange={(e) => set({ pronHints: e.target.checked })}
            />
            {t('pronHints')}
          </label>

          <label className="field" htmlFor="gap-select">
            <span>
              {t('gap')}
              {settings.shadowing ? t('gapAuto') : ''}
            </span>
            <select
              id="gap-select"
              disabled={settings.shadowing}
              value={settings.gap}
              onChange={(e) => set({ gap: Number(e.target.value) })}
            >
              {GAPS.map((v) => (
                <option key={v} value={v}>
                  {v === 0 ? t('gap0') : t('gapN', { n: v })}
                </option>
              ))}
            </select>
          </label>

          <label className="field" htmlFor="rate-range">
            <span>{t('rate', { r: settings.rate.toFixed(2) })}</span>
            <input
              id="rate-range"
              type="range"
              min="0.5"
              max="1.3"
              step="0.05"
              value={settings.rate}
              onChange={(e) => set({ rate: Number(e.target.value) })}
            />
          </label>

          <label className="field" htmlFor="voice-select">
            <span>{t('voice')}</span>
            <select
              id="voice-select"
              value={settings.voiceURI}
              onChange={(e) => set({ voiceURI: e.target.value })}
            >
              <option value="">
                {t('voiceAuto')}
                {best ? `: ${best.voice.name}` : t('voiceNone')}
              </option>
              {speech.voices.map(({ voice, score }) => (
                <option key={voice.voiceURI} value={voice.voiceURI}>
                  {voice.name} ({voice.lang}){score >= HIGH_QUALITY ? t('voiceHQ') : ''}
                </option>
              ))}
            </select>
          </label>
          {best && best.score < HIGH_QUALITY && <p className="hint">{t('voiceBasic')}</p>}
          <p className="hint">{t('shortcuts')}</p>
        </div>
      )}
    </section>
  );
}
