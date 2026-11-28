import { useEffect, useState } from 'react';
import type { TranslationDictionary } from '../i18n/translations';
import { buildEcoRecommendations, computeSessionAudit } from '../services/metrics';
import type {
  EcoRecommendation,
  HistoryRecord,
  Locale,
  SmartDevice,
  ThemeMode,
} from '../types/greendash';

interface EcoAuditPageProps {
  devices: SmartDevice[];
  history: HistoryRecord[];
  theme: ThemeMode;
  locale: Locale;
  t: TranslationDictionary;
  onApplyRecommendation: (action: EcoRecommendation['actionType']) => void;
}

export default function EcoAuditPage({
  devices,
  history,
  theme,
  locale,
  t,
  onApplyRecommendation,
}: EcoAuditPageProps) {
  const [domNodes, setDomNodes] = useState(210);

  useEffect(() => {
    setDomNodes(document.getElementsByTagName('*').length);
  }, [devices.length, theme]);

  const audit = computeSessionAudit(theme, domNodes, theme !== 'low-carbon');
  const recommendations = buildEcoRecommendations(devices, theme);

  const formatTime = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG' : 'fr-FR', {
        month: 'short',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 16).replace('T', ' ');
    }
  };

  return (
    <section aria-labelledby="audit-heading">
      <div className="page-header">
        <div>
          <h1 id="audit-heading" className="page-title">
            {t.auditTitle}
          </h1>
          <p className="page-subtitle">{t.auditSubtitle}</p>
        </div>
        <span className={`grade-badge grade-${audit.ecoGrade}`}>
          Eco-Index {audit.ecoGrade}
        </span>
      </div>

      {/* Live Green IT Session KPIs */}
      <div className="kpi-grid">
        <article className="card">
          <p className="kpi-label">{t.auditTransfer}</p>
          <div className="kpi-value-row">
            <span className="kpi-value mono-num">
              <bdi>{audit.estimatedTransferKb}</bdi>
            </span>
            <span className="kpi-unit">KB</span>
          </div>
          <span className="card-subtitle">Budget &lt; 1500 KB</span>
        </article>

        <article className="card">
          <p className="kpi-label">{t.auditDomNodes}</p>
          <div className="kpi-value-row">
            <span className="kpi-value mono-num">
              <bdi>{audit.domNodes}</bdi>
            </span>
            <span className="kpi-unit">nodes</span>
          </div>
          <span className="card-subtitle">content-visibility: auto</span>
        </article>

        <article className="card">
          <p className="kpi-label">{t.auditSessionCarbon}</p>
          <div className="kpi-value-row">
            <span className="kpi-value mono-num">
              <bdi>{audit.sessionCarbonMg}</bdi>
            </span>
            <span className="kpi-unit">mgCO2e</span>
          </div>
          <span className="card-subtitle">
            {t.auditPollingStatus}: {audit.pollingActive ? t.statusActive : t.statusPaused}
          </span>
        </article>

        <article className="card">
          <p className="kpi-label">{t.auditEfficiency}</p>
          <div className="kpi-value-row">
            <span className="kpi-value mono-num">
              <bdi>{audit.modeEfficiencyScore}%</bdi>
            </span>
          </div>
          <span className="card-subtitle">
            {t.auditAnimationsStatus}:{' '}
            {audit.animationsEnabled ? t.statusActive : t.statusDisabled}
          </span>
        </article>
      </div>

      {/* Actionable Recommendations */}
      <article className="card" style={{ marginBottom: '20px' }}>
        <div className="card-header">
          <div>
            <h2 className="card-title">{t.recsTitle}</h2>
            <p className="card-subtitle">{t.recsSubtitle}</p>
          </div>
        </div>
        <div className="two-col-grid" style={{ marginBottom: 0 }}>
          {recommendations.map((rec) => {
            const title = t[rec.titleKey as keyof TranslationDictionary] as string;
            const desc = t[rec.descKey as keyof TranslationDictionary] as string;
            return (
              <div
                key={rec.id}
                className="card"
                style={{
                  background: 'var(--bg-elevated)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                  <h3 className="device-name">{title}</h3>
                  {rec.savingsWatts ? (
                    <span className="delta-badge delta-good mono-num">
                      <bdi>-{rec.savingsWatts} W</bdi>
                    </span>
                  ) : null}
                </div>
                <p className="card-subtitle" style={{ margin: 0 }}>
                  {desc}
                </p>
                <div style={{ marginTop: 'auto' }}>
                  <button
                    type="button"
                    className={rec.applicable ? 'btn-primary' : 'pill-btn'}
                    disabled={!rec.applicable}
                    onClick={() => onApplyRecommendation(rec.actionType)}
                  >
                    {rec.applicable ? t.recApply : t.recApplied}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </article>

      {/* 120+ Historical Records with content-visibility: auto */}
      <article className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">
              {t.historyTitle} (<bdi>{history.length}</bdi>)
            </h2>
            <p className="card-subtitle">{t.historySubtitle}</p>
          </div>
        </div>

        <div className="history-header" aria-hidden="true">
          <span>{t.colTime}</span>
          <span>{t.colRoom}</span>
          <span>{t.colPower}</span>
          <span>{t.colCarbon}</span>
          <span>{t.colGrade}</span>
          <span>{t.colMode}</span>
        </div>

        <div className="history-list" role="region" aria-label={t.historyTitle} tabIndex={0}>
          {history.map((row) => (
            <div key={row.id} className="history-row">
              <span className="mono-num">
                <bdi>{formatTime(row.timestamp)}</bdi>
              </span>
              <span>{t.rooms[row.room]}</span>
              <span className="mono-num">
                <bdi>{row.watts} W</bdi>
              </span>
              <span className="mono-num">
                <bdi>{row.carbonGrams} gCO2e</bdi>
              </span>
              <span>
                <span className={`grade-badge grade-${row.ecoGrade}`} style={{ minWidth: '28px', height: '28px', fontSize: '0.85rem' }}>
                  {row.ecoGrade}
                </span>
              </span>
              <span className="tag">{t.themes[row.mode]}</span>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}
