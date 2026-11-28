import { useState } from 'react';
import type { TranslationDictionary } from '../i18n/translations';
import type { AppPreferences, Locale, ThemeMode } from '../types/greendash';

interface SettingsPageProps {
  prefs: AppPreferences;
  t: TranslationDictionary;
  onChangeLocale: (locale: Locale) => void;
  onChangeTheme: (theme: ThemeMode) => void;
  onUpdatePrefs: (partial: Partial<AppPreferences>) => void;
  onExportJson: () => void;
  onResetAll: () => void;
  onSimulateLoading: () => void;
  onSimulateError: () => void;
}

export default function SettingsPage({
  prefs,
  t,
  onChangeLocale,
  onChangeTheme,
  onUpdatePrefs,
  onExportJson,
  onResetAll,
  onSimulateLoading,
  onSimulateError,
}: SettingsPageProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <section aria-labelledby="settings-heading">
      <div className="page-header">
        <div>
          <h1 id="settings-heading" className="page-title">
            {t.settingsTitle}
          </h1>
          <p className="page-subtitle">{t.settingsSubtitle}</p>
        </div>
      </div>

      <div className="two-col-grid">
        <article className="card">
          <h2 className="card-title" style={{ marginBottom: '12px' }}>
            {t.settingsLangSection}
          </h2>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="pill-btn"
              aria-pressed={prefs.locale === 'ar'}
              onClick={() => onChangeLocale('ar')}
            >
              العربية (RTL)
            </button>
            <button
              type="button"
              className="pill-btn"
              aria-pressed={prefs.locale === 'fr'}
              onClick={() => onChangeLocale('fr')}
            >
              Français (LTR)
            </button>
          </div>
        </article>

        <article className="card">
          <h2 className="card-title" style={{ marginBottom: '12px' }}>
            {t.settingsThemeSection}
          </h2>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {(['dark', 'light', 'low-carbon'] as ThemeMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                className="pill-btn"
                aria-pressed={prefs.theme === mode}
                onClick={() => onChangeTheme(mode)}
              >
                {t.themes[mode]}
              </button>
            ))}
          </div>
        </article>

        <article className="card">
          <h2 className="card-title" style={{ marginBottom: '12px' }}>
            {t.settingsAlertsSection}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', minHeight: '44px' }}>
              <input
                type="checkbox"
                checked={prefs.alertsEnabled}
                onChange={(e) => onUpdatePrefs({ alertsEnabled: e.target.checked })}
                style={{ width: '20px', height: '20px', accentColor: 'var(--accent)' }}
              />
              <span>{t.settingsAlertsToggle}</span>
            </label>

            <div className="form-field">
              <label htmlFor="threshold-input">{t.settingsThresholdLabel}</label>
              <input
                id="threshold-input"
                type="number"
                min={300}
                max={5000}
                step={50}
                className="input mono-num"
                value={prefs.powerThresholdWatts}
                onChange={(e) =>
                  onUpdatePrefs({
                    powerThresholdWatts: Math.max(300, Number(e.target.value) || 1800),
                  })
                }
              />
            </div>
          </div>
        </article>

        <article className="card">
          <h2 className="card-title" style={{ marginBottom: '12px' }}>
            {t.settingsDataSection}
          </h2>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
            <button type="button" className="btn-primary" onClick={onExportJson}>
              {t.exportJsonBtn}
            </button>

            {!confirmReset ? (
              <button type="button" className="btn-danger" onClick={() => setConfirmReset(true)}>
                {t.resetDataBtn}
              </button>
            ) : (
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-danger"
                  onClick={() => {
                    onResetAll();
                    setConfirmReset(false);
                  }}
                >
                  {t.resetConfirmText}
                </button>
                <button
                  type="button"
                  className="pill-btn"
                  onClick={() => setConfirmReset(false)}
                >
                  {t.cancel}
                </button>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button type="button" className="pill-btn" onClick={onSimulateLoading}>
              {t.simulateLoading}
            </button>
            <button type="button" className="pill-btn" onClick={onSimulateError}>
              {t.simulateError}
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
