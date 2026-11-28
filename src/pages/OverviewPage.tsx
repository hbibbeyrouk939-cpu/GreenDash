import type { TranslationDictionary } from '../i18n/translations';
import { computeDeviceWatts } from '../services/metrics';
import type {
  HistoryRecord,
  KpiSummary,
  Locale,
  RoomConsumption,
  SmartDevice,
  ThemeMode,
} from '../types/greendash';
import { PowerArcGauge, RoomBarChart, TrendSparkChart } from '../components/Charts';
import { BoltIcon, DevicesIcon, EcoBatteryIcon, LeafIcon } from '../components/Icons';

interface OverviewPageProps {
  devices: SmartDevice[];
  history: HistoryRecord[];
  kpis: KpiSummary;
  rooms: RoomConsumption[];
  thresholdWatts: number;
  locale: Locale;
  theme: ThemeMode;
  t: TranslationDictionary;
  onToggleDevice: (id: string) => void;
  onChangeIntensity: (id: string, value: number) => void;
}

export default function OverviewPage({
  devices,
  history,
  kpis,
  rooms,
  thresholdWatts,
  locale,
  theme,
  t,
  onToggleDevice,
  onChangeIntensity,
}: OverviewPageProps) {
  const topConsumers = [...devices]
    .sort((a, b) => computeDeviceWatts(b) - computeDeviceWatts(a))
    .slice(0, 4);

  const deltaClass =
    kpis.wattsDeltaPercent > 5
      ? 'delta-bad'
      : kpis.wattsDeltaPercent < -5
      ? 'delta-good'
      : 'delta-warn';

  const deltaArrow = kpis.wattsDeltaPercent > 0 ? '▲ +' : kpis.wattsDeltaPercent < 0 ? '▼ ' : '● ';
  const isLC = theme === 'low-carbon';
  const eff = isLC ? 96 : theme === 'dark' ? 86 : 79;

  return (
    <section aria-labelledby="overview-heading">
      <div className="page-header">
        <div>
          <h1 id="overview-heading" className="page-title">
            {t.overviewTitle}
          </h1>
          <p className="page-subtitle">{t.overviewSubtitle}</p>
        </div>
      </div>

      {/* Signature Bento Hero: Arc Gauge + 2x2 Compact Metric Tiles */}
      <div className="hero-bento">
        <article className="hero-gauge-card">
          <div className="hero-gauge-inner">
            <div className="hero-top-row">
              <div>
                <div className="tile-label">{t.kpiPower}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  {t.kpiEcoIndex} · <bdi>{kpis.ecoScore}/100</bdi>
                </div>
              </div>
              <span className={`delta-badge ${deltaClass}`}>
                <bdi>{`${deltaArrow}${kpis.wattsDeltaPercent}%`}</bdi>
              </span>
            </div>
            <div className="hero-gauge-wrap">
              <PowerArcGauge
                kpis={kpis}
                thresholdWatts={thresholdWatts}
                theme={theme}
                label={t.kpiPower}
              />
            </div>
            <div className="eco-scale" aria-label={`Eco-Index ${kpis.ecoGrade}`}>
              {(['A', 'B', 'C', 'D', 'E'] as const).map((g) => (
                <div
                  key={g}
                  className={`eco-seg g-${g} ${kpis.ecoGrade === g ? 'active' : ''}`}
                >
                  {g}
                </div>
              ))}
            </div>
          </div>
        </article>

        <div className="metrics-quad">
          <article className="metric-tile">
            <div className="tile-head">
              <span className="tile-label">{t.kpiDailyKwh}</span>
              <span className="tile-icon">
                <BoltIcon size={16} />
              </span>
            </div>
            <div>
              <span className="tile-val mono-num">
                <bdi>{kpis.projectedDailyKwh}</bdi>
              </span>
              <span className="tile-unit">kWh</span>
            </div>
            <div className="tile-foot">
              <span>{t.standbyLabel}</span>
              <bdi>{kpis.standbyWatts} W</bdi>
            </div>
          </article>

          <article className="metric-tile">
            <div className="tile-head">
              <span className="tile-label">{t.kpiCarbon}</span>
              <span className="tile-icon cyan">
                <LeafIcon size={16} />
              </span>
            </div>
            <div>
              <span className="tile-val mono-num">
                <bdi>{kpis.carbonGramsPerHour}</bdi>
              </span>
              <span className="tile-unit">g/h</span>
            </div>
            <div className="tile-foot">
              <span>CO₂e</span>
              <span className={`delta-badge ${deltaClass}`} style={{ padding: '1px 6px' }}>
                <bdi>{`${deltaArrow}${kpis.carbonDeltaPercent}%`}</bdi>
              </span>
            </div>
          </article>

          <article className="metric-tile">
            <div className="tile-head">
              <span className="tile-label">{t.activeDevicesCount}</span>
              <span className="tile-icon">
                <DevicesIcon size={16} />
              </span>
            </div>
            <div>
              <span className="tile-val mono-num">
                <bdi>
                  {kpis.activeCount}/{kpis.totalCount}
                </bdi>
              </span>
            </div>
            <div className="dot-matrix" aria-hidden="true">
              {devices.map((d) => (
                <span key={d.id} className={`d-dot ${d.isOn ? 'on' : ''}`} />
              ))}
            </div>
          </article>

          <article className="metric-tile">
            <div className="tile-head">
              <span className="tile-label">{t.auditEfficiency}</span>
              <span className="tile-icon warn">
                <EcoBatteryIcon size={16} />
              </span>
            </div>
            <div>
              <span className="tile-val mono-num">
                <bdi>{eff}%</bdi>
              </span>
            </div>
            <div className="tile-foot">
              <span>{t.themes[theme]}</span>
              <bdi>{isLC ? '-42% CO₂' : '17 KB'}</bdi>
            </div>
          </article>
        </div>
      </div>

      {/* Smooth 24h Curve & Stacked Room Breakdown */}
      <div className="two-col-grid">
        <article className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">{t.chartTrendTitle}</h2>
              <p className="card-subtitle">
                <bdi>295 gCO2e/kWh · 24h</bdi>
              </p>
            </div>
          </div>
          <TrendSparkChart history={history} t={t} theme={theme} />
        </article>

        <article className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">{t.chartRoomTitle}</h2>
            </div>
          </div>
          <RoomBarChart rooms={rooms} t={t} theme={theme} />
        </article>
      </div>

      {/* Quick Control for Top Energy Consumers */}
      <article className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">{t.topConsumersTitle}</h2>
            <p className="card-subtitle">{t.topConsumersSubtitle}</p>
          </div>
        </div>
        <div className="devices-grid">
          {topConsumers.map((dev) => {
            const currentW = computeDeviceWatts(dev);
            const pct = Math.min(100, Math.round((currentW / Math.max(1, dev.maxWatts)) * 100));
            const label = locale === 'ar' ? dev.nameAr : dev.nameFr;
            return (
              <div key={dev.id} className={`device-card ${dev.isOn ? 'is-on' : ''}`}>
                <div className="device-head">
                  <div>
                    <h3 className="device-name">{label}</h3>
                    <div className="device-meta">
                      <span className="tag">{t.rooms[dev.room]}</span>
                      <span className="tag">{t.categories[dev.category]}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={dev.isOn}
                    aria-label={label}
                    className="switch-btn"
                    onClick={() => onToggleDevice(dev.id)}
                  >
                    <span className="switch-track">
                      <span className="switch-thumb" />
                    </span>
                  </button>
                </div>
                <div>
                  <div className="power-meter-row">
                    <strong className="mono-num" style={{ fontSize: '1.15rem' }}>
                      <bdi>{currentW} W</bdi>
                    </strong>
                    <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      <bdi>{dev.isOn ? `${pct}%` : t.filterOff}</bdi>
                    </span>
                  </div>
                  <div className="power-bar">
                    <div className="power-bar-fill" style={{ width: `${dev.isOn ? pct : 0}%` }} />
                  </div>
                </div>
                {dev.supportsIntensity ? (
                  <div className="slider-row">
                    <div className="slider-label-row">
                      <label htmlFor={`quick-slider-${dev.id}`}>{t.intensityLabel}</label>
                      <bdi>{dev.intensity}%</bdi>
                    </div>
                    <input
                      id={`quick-slider-${dev.id}`}
                      type="range"
                      min={10}
                      max={100}
                      step={5}
                      disabled={!dev.isOn}
                      value={dev.intensity}
                      className="range-input"
                      onChange={(e) => onChangeIntensity(dev.id, Number(e.target.value))}
                    />
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </article>
    </section>
  );
}
