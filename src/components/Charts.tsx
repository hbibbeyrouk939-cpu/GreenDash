import type { TranslationDictionary } from '../i18n/translations';
import type { HistoryRecord, KpiSummary, RoomConsumption, RoomId, ThemeMode } from '../types/greendash';

const ROOM_COLORS: Record<RoomId, string> = {
  living: '#10b981',
  kitchen: '#06b6d4',
  office: '#a78bfa',
  bedroom: '#f59e0b',
};

interface PowerGaugeProps {
  kpis: KpiSummary;
  thresholdWatts: number;
  theme: ThemeMode;
  label: string;
}

export function PowerArcGauge({ kpis, thresholdWatts, theme, label }: PowerGaugeProps) {
  const max = Math.max(thresholdWatts, 1800);
  const pct = Math.min(1, kpis.totalWatts / max);
  const r = 84;
  const arcLen = Math.PI * r;
  const offset = (arcLen * (1 - pct)).toFixed(1);
  const strokeColor = pct > 0.85 ? 'var(--danger)' : pct > 0.65 ? 'var(--warning)' : 'var(--accent)';
  const angle = -Math.PI + pct * Math.PI;
  const dotX = (110 + r * Math.cos(angle)).toFixed(1);
  const dotY = (106 + r * Math.sin(angle)).toFixed(1);
  const isLC = theme === 'low-carbon';

  return (
    <svg
      viewBox="0 0 220 124"
      width="100%"
      direction="ltr"
      role="img"
      aria-label={`${label}: ${kpis.totalWatts} W`}
      style={{ maxWidth: '290px', display: 'block', direction: 'ltr' }}
    >
      <defs>
        <linearGradient id="gdArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="55%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <path d="M 26 106 A 84 84 0 0 1 194 106" fill="none" stroke="var(--bg-elevated)" strokeWidth="14" strokeLinecap="round" />
      <path d="M 26 106 A 84 84 0 0 1 194 106" fill="none" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="2 11" />
      <path
        d="M 26 106 A 84 84 0 0 1 194 106"
        fill="none"
        stroke={isLC ? 'var(--accent)' : 'url(#gdArcGrad)'}
        strokeWidth="14"
        strokeLinecap="round"
        strokeDasharray={arcLen.toFixed(1)}
        strokeDashoffset={offset}
        style={isLC ? undefined : { filter: 'drop-shadow(0 0 10px rgba(16, 185, 129, 0.35))' }}
      />
      <circle cx={dotX} cy={dotY} r="6" fill="var(--bg-surface)" stroke={strokeColor} strokeWidth="3.5" />
      <text x="110" y="84" textAnchor="middle" fill="var(--text-primary)" fontSize="30" fontWeight="700" fontFamily="var(--font-mono)">
        {kpis.totalWatts}
      </text>
      <text x="110" y="103" textAnchor="middle" fill="var(--text-secondary)" fontSize="11.5" fontFamily="var(--font-mono)">
        W / {max} W
      </text>
      <text x="26" y="121" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-mono)">
        0
      </text>
      <text x="194" y="121" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-mono)">
        {max}
      </text>
    </svg>
  );
}

interface RoomBarChartProps {
  rooms: RoomConsumption[];
  t: TranslationDictionary;
  theme: ThemeMode;
}

export function RoomBarChart({ rooms, t, theme }: RoomBarChartProps) {
  const maxWatts = Math.max(100, ...rooms.map((r) => r.watts));
  return (
    <div>
      {theme === 'low-carbon' ? (
        <p className="card-subtitle" style={{ marginBottom: '10px' }}>
          {t.chartLowCarbonNote}
        </p>
      ) : (
        <div
          style={{
            display: 'flex',
            height: '10px',
            borderRadius: '999px',
            overflow: 'hidden',
            background: 'var(--bg-elevated)',
            gap: '2px',
            marginBottom: '14px',
          }}
          aria-hidden="true"
        >
          {rooms.map((r) => (
            <div
              key={r.room}
              style={{
                width: `${Math.max(3, r.sharePercent)}%`,
                background: ROOM_COLORS[r.room],
              }}
            />
          ))}
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {rooms.map((item) => (
          <div
            key={item.room}
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr auto',
              gap: '10px',
              alignItems: 'center',
              padding: '10px 12px',
              borderRadius: '10px',
              background: 'var(--bg-surface-2)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                <strong>{t.rooms[item.room]}</strong>
                <span className="mono-num" style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                  <bdi>{item.sharePercent}%</bdi>
                </span>
              </div>
              <div style={{ height: '6px', borderRadius: '999px', background: 'var(--bg-elevated)', overflow: 'hidden', marginTop: '6px' }}>
                <div
                  style={{
                    height: '100%',
                    borderRadius: '999px',
                    width: `${Math.max(3, Math.round((item.watts / maxWatts) * 100))}%`,
                    background: ROOM_COLORS[item.room],
                  }}
                />
              </div>
            </div>
            <strong className="mono-num" style={{ fontSize: '0.9rem' }}>
              <bdi>{item.watts} W</bdi>
            </strong>
          </div>
        ))}
      </div>
    </div>
  );
}

interface TrendSparkChartProps {
  history: HistoryRecord[];
  t: TranslationDictionary;
  theme: ThemeMode;
}

export function TrendSparkChart({ history, t, theme }: TrendSparkChartProps) {
  const slice = history.slice(0, 24).reverse();
  const maxW = Math.max(400, ...slice.map((r) => r.watts));
  const minW = Math.min(...slice.map((r) => r.watts));
  const avg = Math.round(slice.reduce((acc, r) => acc + r.watts, 0) / Math.max(1, slice.length));

  if (theme === 'low-carbon') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <p className="card-subtitle">{t.chartLowCarbonNote}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
          <div className="card" style={{ padding: '10px' }}>
            <div className="card-subtitle">Min</div>
            <strong className="mono-num"><bdi>{minW} W</bdi></strong>
          </div>
          <div className="card" style={{ padding: '10px' }}>
            <div className="card-subtitle">Avg</div>
            <strong className="mono-num"><bdi>{avg} W</bdi></strong>
          </div>
          <div className="card" style={{ padding: '10px' }}>
            <div className="card-subtitle">Peak</div>
            <strong className="mono-num"><bdi>{maxW} W</bdi></strong>
          </div>
        </div>
      </div>
    );
  }

  const width = 440;
  const height = 196;
  const padL = 42;
  const padR = 14;
  const padT = 22;
  const padB = 26;
  const span = Math.max(1, maxW - minW);

  const coords = slice.map((rec, i) => ({
    x: padL + (i / Math.max(1, slice.length - 1)) * (width - padL - padR),
    y: height - padB - ((rec.watts - minW) / span) * (height - padT - padB),
    watts: rec.watts,
  }));

  let pathD = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
  for (let i = 1; i < coords.length; i += 1) {
    const p0 = coords[i - 1];
    const p1 = coords[i];
    const cx = ((p0.x + p1.x) / 2).toFixed(1);
    pathD += ` C ${cx} ${p0.y.toFixed(1)}, ${cx} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }
  const areaD = `${pathD} L ${coords[coords.length - 1].x.toFixed(1)} ${height - padB} L ${coords[0].x.toFixed(1)} ${height - padB} Z`;
  const peakPt = coords.reduce((best, c) => (c.watts > best.watts ? c : best), coords[0]);
  const midW = Math.round((maxW + minW) / 2);

  return (
    <figure style={{ margin: 0 }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height="196"
        role="img"
        aria-label={t.chartTrendTitle}
        direction="ltr"
        style={{ display: 'block', direction: 'ltr' }}
      >
        <defs>
          <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.34" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.01" />
          </linearGradient>
        </defs>
        <line x1={padL} y1={padT} x2={width - padR} y2={padT} stroke="var(--border-subtle)" strokeDasharray="3 4" />
        <line x1={padL} y1={(padT + height - padB) / 2} x2={width - padR} y2={(padT + height - padB) / 2} stroke="var(--border-subtle)" strokeDasharray="3 4" />
        <line x1={padL} y1={height - padB} x2={width - padR} y2={height - padB} stroke="var(--border-subtle)" />
        <text x={padL - 6} y={padT + 4} textAnchor="end" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">{maxW}</text>
        <text x={padL - 6} y={(padT + height - padB) / 2 + 4} textAnchor="end" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">{midW}</text>
        <text x={padL - 6} y={height - padB + 4} textAnchor="end" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">{minW}</text>
        <path d={areaD} fill="url(#trendFill)" />
        <path d={pathD} fill="none" stroke="var(--accent)" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx={peakPt.x.toFixed(1)} cy={peakPt.y.toFixed(1)} r="4.5" fill="var(--bg-surface)" stroke="var(--accent-bright)" strokeWidth="2.5" />
        <rect x={Math.min(width - 76, Math.max(padL, peakPt.x - 32)).toFixed(1)} y={Math.max(2, peakPt.y - 22).toFixed(1)} width="64" height="17" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x={Math.min(width - 44, Math.max(padL + 32, peakPt.x)).toFixed(1)} y={Math.max(13, peakPt.y - 10).toFixed(1)} textAnchor="middle" fill="var(--accent-bright)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">{peakPt.watts}W</text>
        <text x={padL} y={height - 6} fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">-24h</text>
        <text x={(padL + width - padR) / 2} y={height - 6} textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">-12h</text>
        <text x={width - padR} y={height - 6} textAnchor="end" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">Now</text>
      </svg>
    </figure>
  );
}
