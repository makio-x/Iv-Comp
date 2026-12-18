import React, { useEffect, useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { Language, Translations } from '../data/i18n';

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  t: Translations;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  predictFirst: boolean;
  onTogglePredictFirst: (next: boolean) => void;
  autoRunOnSelect: boolean;
  onToggleAutoRunOnSelect: (next: boolean) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  visualEffectsEnabled: boolean;
  onToggleVisualEffects: (next: boolean) => void;
  showEducationalAlerts: boolean;
  onToggleEducationalAlerts: (next: boolean) => void;
  streak: number;
  onResetProgress: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  open,
  onClose,
  t,
  language,
  onChangeLanguage,
  darkMode,
  onToggleDarkMode,
  predictFirst,
  onTogglePredictFirst,
  autoRunOnSelect,
  onToggleAutoRunOnSelect,
  soundEnabled,
  onToggleSound,
  visualEffectsEnabled,
  onToggleVisualEffects,
  showEducationalAlerts,
  onToggleEducationalAlerts,
  streak,
  onResetProgress,
}) => {
  const [resetConfirmed, setResetConfirmed] = useState(false);

  useEffect(() => {
    if (!open) {
      setResetConfirmed(false);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const ToggleRow = ({
    id,
    label,
    desc,
    checked,
    onChange,
  }: {
    id: string;
    label: string;
    desc: string;
    checked: boolean;
    onChange: (next: boolean) => void;
  }) => (
    <label
      htmlFor={id}
      className="flex items-start justify-between gap-4 py-2.5 cursor-pointer select-none"
    >
      <span className="min-w-0">
        <span className="block text-sm font-medium text-slate-900 dark:text-slate-100">
          {label}
        </span>
        <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
          {desc}
        </span>
      </span>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-4 w-4 rounded border-slate-300 dark:border-slate-600 accent-blue-600 shrink-0 cursor-pointer"
      />
    </label>
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[88vh] flex flex-col rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2
              id="settings-modal-title"
              className="text-lg font-bold text-slate-900 dark:text-slate-100"
            >
              {t.settingsTitle}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {t.settingsSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeBtn}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="px-5 py-4 overflow-y-auto space-y-4 divide-y divide-slate-200 dark:divide-slate-800">
          {/* Language Selection */}
          <div className="flex items-center justify-between gap-4 pb-1">
            <div>
              <span className="block text-sm font-medium text-slate-900 dark:text-slate-100">
                {t.languageLabel}
              </span>
              <span className="block text-xs text-slate-500 dark:text-slate-400">
                English / العربية
              </span>
            </div>
            <div
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800"
              role="group"
              aria-label={t.languageLabel}
            >
              <button
                type="button"
                onClick={() => onChangeLanguage('en')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  language === 'en'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onChangeLanguage('ar')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  language === 'ar'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                العربية
              </button>
            </div>
          </div>

          {/* Appearance & Modes */}
          <div className="pt-2 divide-y divide-slate-100 dark:divide-slate-800/70">
            <ToggleRow
              id="setting-dark-mode"
              label={t.darkModeLabel}
              desc={t.darkModeDesc}
              checked={darkMode}
              onChange={() => onToggleDarkMode()}
            />
            <ToggleRow
              id="setting-predict-first"
              label={`${t.predictFirstLabel} (${t.streakLabel}: ${streak})`}
              desc={t.predictFirstDesc}
              checked={predictFirst}
              onChange={onTogglePredictFirst}
            />
            <ToggleRow
              id="setting-auto-run"
              label={t.autoRunLabel}
              desc={t.autoRunDesc}
              checked={autoRunOnSelect}
              onChange={onToggleAutoRunOnSelect}
            />
            <ToggleRow
              id="setting-sound"
              label={t.soundEffectsLabel}
              desc={t.soundEffectsDesc}
              checked={soundEnabled}
              onChange={() => onToggleSound()}
            />
            <ToggleRow
              id="setting-visual-fx"
              label={t.visualEffectsLabel}
              desc={t.visualEffectsDesc}
              checked={visualEffectsEnabled}
              onChange={onToggleVisualEffects}
            />
            <ToggleRow
              id="setting-edu-alerts"
              label={t.eduAlertsLabel}
              desc={t.eduAlertsDesc}
              checked={showEducationalAlerts}
              onChange={onToggleEducationalAlerts}
            />
          </div>

          {/* Reset Progress & Data */}
          <div className="pt-4 space-y-2.5">
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.resetDataTitle}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {t.resetDataDesc}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setResetConfirmed(true);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-950/70 text-xs font-semibold text-rose-700 dark:text-rose-300 transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.resetDataBtn}</span>
              </button>

              {resetConfirmed && (
                <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {t.resetDoneMsg}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end px-5 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
