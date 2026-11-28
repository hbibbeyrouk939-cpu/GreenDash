import { lazy, Suspense, startTransition, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertIcon,
  AuditIcon,
  DashboardIcon,
  DevicesIcon,
  EcoBatteryIcon,
  LeafIcon,
  MoonIcon,
  SettingsIcon,
  SunIcon,
} from './components/Icons';
import { SafeViewTransition } from './components/SafeViewTransition';
import { DashboardSkeleton } from './components/Skeletons';
import { ToastRegion } from './components/ToastRegion';
import { TRANSLATIONS } from './i18n/translations';
import OverviewPage from './pages/OverviewPage';
import { computeKpis, computeRoomBreakdown } from './services/metrics';
import { storageService } from './services/storage';
import type {
  AppPreferences,
  EcoRecommendation,
  HistoryRecord,
  Locale,
  RoomId,
  RoutePath,
  SmartDevice,
  ThemeMode,
  ToastItem,
} from './types/greendash';

const DevicesPage = lazy(() => import('./pages/DevicesPage'));
const EcoAuditPage = lazy(() => import('./pages/EcoAuditPage'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));

const VALID_ROUTES: RoutePath[] = ['/', '/devices', '/eco-audit', '/settings'];

function getInitialRoute(): RoutePath {
  const path = window.location.pathname as RoutePath;
  return VALID_ROUTES.includes(path) ? path : '/';
}

export default function App() {
  const [route, setRoute] = useState<RoutePath>(getInitialRoute);
  const [devices, setDevices] = useState<SmartDevice[]>(() => storageService.loadDevices());
  const [history, setHistory] = useState<HistoryRecord[]>(() => storageService.loadHistory());
  const [prefs, setPrefs] = useState<AppPreferences>(() => storageService.loadPreferences());

  const [searchQuery, setSearchQuery] = useState('');
  const [roomFilter, setRoomFilter] = useState<RoomId | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'on' | 'off'>('all');

  const [isLoading, setIsLoading] = useState(false);
  const [sensorError, setSensorError] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const thresholdNotifiedRef = useRef(false);

  const t = TRANSLATIONS[prefs.locale];
  const isLowCarbon = prefs.theme === 'low-carbon';

  useEffect(() => {
    document.documentElement.lang = prefs.locale;
    document.documentElement.dir = prefs.locale === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('data-theme', prefs.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        'content',
        prefs.theme === 'light' ? '#F3F7F5' : prefs.theme === 'low-carbon' ? '#000000' : '#050B14'
      );
    }
    storageService.savePreferences(prefs);
  }, [prefs]);

  useEffect(() => {
    storageService.saveDevices(devices);
  }, [devices]);

  useEffect(() => {
    storageService.saveHistory(history);
  }, [history]);

  useEffect(() => {
    const onPopState = () => {
      startTransition(() => setRoute(getInitialRoute()));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const pushToast = useCallback(
    (
      message: string,
      tone: ToastItem['tone'] = 'info',
      action?: { label: string; onAction: () => void }
    ) => {
      if (!prefs.alertsEnabled && tone !== 'danger') return;
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [
        ...prev.slice(-2),
        { id, message, tone, actionLabel: action?.label, onAction: action?.onAction },
      ]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 6000);
    },
    [prefs.alertsEnabled]
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const kpis = useMemo(
    () => computeKpis(devices, history, prefs.theme),
    [devices, history, prefs.theme]
  );

  const rooms = useMemo(() => computeRoomBreakdown(devices), [devices]);

  useEffect(() => {
    if (kpis.totalWatts > prefs.powerThresholdWatts) {
      if (!thresholdNotifiedRef.current) {
        thresholdNotifiedRef.current = true;
        pushToast(t.toastThresholdExceeded, 'warning');
      }
    } else {
      thresholdNotifiedRef.current = false;
    }
  }, [kpis.totalWatts, prefs.powerThresholdWatts, pushToast, t.toastThresholdExceeded]);

  useEffect(() => {
    if (isLowCarbon || sensorError) return undefined;
    const timer = window.setInterval(() => {
      const topRoom = rooms.reduce((best, cur) => (cur.watts > best.watts ? cur : best), rooms[0]);
      const entry: HistoryRecord = {
        id: `hist-${Date.now()}`,
        timestamp: new Date().toISOString(),
        room: topRoom?.room ?? 'living',
        watts: Math.round(kpis.totalWatts),
        kwh: Number((kpis.totalWatts / 1000).toFixed(2)),
        carbonGrams: kpis.carbonGramsPerHour,
        ecoGrade: kpis.ecoGrade,
        activeDevices: kpis.activeCount,
        mode: prefs.theme,
      };
      setHistory((prev) => [entry, ...prev].slice(0, 140));
    }, prefs.liveTelemetryIntervalMs);
    return () => window.clearInterval(timer);
  }, [isLowCarbon, sensorError, rooms, kpis, prefs.theme, prefs.liveTelemetryIntervalMs]);

  const navigate = (nextRoute: RoutePath) => {
    if (nextRoute === route) return;
    if (window.location.pathname !== nextRoute) {
      window.history.pushState({}, '', nextRoute);
    }
    startTransition(() => setRoute(nextRoute));
  };

  const handleChangeTheme = (theme: ThemeMode) => {
    setPrefs((prev) => ({ ...prev, theme }));
    pushToast(`${t.toastThemeChanged} ${t.themes[theme]}`, 'info');
  };

  const handleChangeLocale = (locale: Locale) => {
    setPrefs((prev) => ({ ...prev, locale }));
  };

  const handleToggleDevice = useCallback((id: string) => {
    setDevices((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, isOn: !d.isOn, updatedAt: new Date().toISOString() } : d
      )
    );
  }, []);

  const handleChangeIntensity = useCallback((id: string, value: number) => {
    setDevices((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, intensity: value, updatedAt: new Date().toISOString() } : d
      )
    );
  }, []);

  const handleSaveDevice = useCallback(
    (payload: Omit<SmartDevice, 'id' | 'updatedAt'>, existingId?: string) => {
      const now = new Date().toISOString();
      if (existingId) {
        setDevices((prev) =>
          prev.map((d) => (d.id === existingId ? { ...d, ...payload, updatedAt: now } : d))
        );
        pushToast(t.toastUpdated, 'success');
      } else {
        const created: SmartDevice = {
          ...payload,
          id: `dev-${Date.now().toString(36)}`,
          updatedAt: now,
        };
        setDevices((prev) => [created, ...prev]);
        pushToast(t.toastAdded, 'success');
      }
    },
    [pushToast, t.toastAdded, t.toastUpdated]
  );

  const handleDeleteDevice = useCallback(
    (id: string) => {
      const target = devices.find((d) => d.id === id);
      if (!target) return;
      setDevices((prev) => prev.filter((d) => d.id !== id));
      pushToast(t.toastDeleted, 'danger', {
        label: t.undo,
        onAction: () => {
          setDevices((prev) => [target, ...prev]);
          pushToast(t.toastUndone, 'success');
        },
      });
    },
    [devices, pushToast, t.toastDeleted, t.toastUndone, t.undo]
  );

  const handleApplyRecommendation = useCallback(
    (action: EcoRecommendation['actionType']) => {
      if (action === 'enable-low-carbon') {
        handleChangeTheme('low-carbon');
        return;
      }
      if (action === 'dim-high-consumers') {
        setDevices((prev) =>
          prev.map((d) =>
            d.isOn && d.supportsIntensity && d.intensity > 65 ? { ...d, intensity: 60 } : d
          )
        );
      } else if (action === 'optimize-hvac') {
        setDevices((prev) =>
          prev.map((d) =>
            d.isOn && d.category === 'climate' && d.intensity > 55 ? { ...d, intensity: 55 } : d
          )
        );
      } else if (action === 'standby-trim') {
        setDevices((prev) => prev.map((d) => (!d.isOn ? { ...d, standbyWatts: 0 } : d)));
      }
      pushToast(t.toastRecApplied, 'success');
    },
    [pushToast, t.toastRecApplied]
  );

  const handleExportJson = () => {
    const json = storageService.exportPayload(devices, history, prefs);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `greendash-export-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    pushToast(t.toastExported, 'success');
  };

  const handleResetAll = () => {
    const fresh = storageService.resetAll();
    setDevices(fresh.devices);
    setHistory(fresh.history);
    setPrefs(fresh.prefs);
    pushToast(t.toastReset, 'info');
  };

  const triggerLoadingPreview = () => {
    setIsLoading(true);
    window.setTimeout(() => setIsLoading(false), 750);
  };

  const navItems: Array<{ path: RoutePath; label: string; icon: React.ReactNode }> = [
    { path: '/', label: t.navOverview, icon: <DashboardIcon /> },
    { path: '/devices', label: t.navDevices, icon: <DevicesIcon /> },
    { path: '/eco-audit', label: t.navEcoAudit, icon: <AuditIcon /> },
    { path: '/settings', label: t.navSettings, icon: <SettingsIcon /> },
  ];

  return (
    <div className="app-shell">
      {/* Ambient Blurred Glow Orbs for Glassmorphism Refraction */}
      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-orb ambient-orb-cyan" />
        <div className="ambient-orb ambient-orb-mint" />
      </div>

      <a href="#main-content" className="skip-link">
        {t.skipToMain}
      </a>

      {/* Desktop Sidebar */}
      <aside className="sidebar" aria-label="GreenDash Navigation">
        <div className="brand">
          <div className="brand-mark">
            <LeafIcon size={20} />
          </div>
          <div>
            <p className="brand-title">{t.appName}</p>
            <p className="brand-sub">{t.tagline}</p>
          </div>
        </div>

        <nav aria-label="Primary">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.path}>
                <button
                  type="button"
                  className="nav-btn"
                  aria-current={route === item.path ? 'page' : undefined}
                  onClick={() => navigate(item.path)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-card">
          <div className="live-pill">
            <span className="live-dot" />
            <span>{isLowCarbon ? t.statusPaused : t.statusActive}</span>
          </div>
          <button
            type="button"
            className="pill-btn"
            aria-pressed={isLowCarbon}
            style={{ width: '100%' }}
            onClick={() => handleChangeTheme(isLowCarbon ? 'dark' : 'low-carbon')}
          >
            <EcoBatteryIcon />
            <span>{t.lowCarbonShort}</span>
          </button>
        </div>
      </aside>

      <div className="main-column">
        {/* Sleek Single-Row Top Bar */}
        <header className="topbar">
          <div className="topbar-left">
            <div className="mobile-brand">
              <div className="brand-mark" style={{ width: '32px', height: '32px', borderRadius: '9px' }}>
                <LeafIcon size={17} />
              </div>
              <span>{t.appName}</span>
            </div>
            <div className="topbar-status">
              <span className={`grade-badge grade-${kpis.ecoGrade}`}>{kpis.ecoGrade}</span>
              <strong className="mono-num">
                <bdi>{kpis.totalWatts} W</bdi>
              </strong>
            </div>
          </div>

          <div className="topbar-controls">
            <button
              type="button"
              className="ctrl-btn"
              aria-pressed={isLowCarbon}
              aria-label={t.themeLowCarbon}
              onClick={() => handleChangeTheme(isLowCarbon ? 'dark' : 'low-carbon')}
            >
              <EcoBatteryIcon />
              <span className="ctrl-label-hide">{t.themeLowCarbon}</span>
            </button>

            <button
              type="button"
              className="ctrl-btn"
              aria-label={prefs.theme === 'dark' ? t.themeLight : t.themeDark}
              onClick={() => handleChangeTheme(prefs.theme === 'dark' ? 'light' : 'dark')}
            >
              {prefs.theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>

            <button
              type="button"
              className="ctrl-btn mono-num"
              aria-label={t.switchLangLabel}
              onClick={() => handleChangeLocale(prefs.locale === 'ar' ? 'fr' : 'ar')}
            >
              {prefs.locale === 'ar' ? 'FR' : 'عربي'}
            </button>
          </div>
        </header>

        <main id="main-content" className="main-content" tabIndex={-1}>
          {sensorError ? (
            <section className="card state-panel" role="alert">
              <AlertIcon size={32} />
              <h1 className="page-title">{t.sensorErrorTitle}</h1>
              <p className="page-subtitle">{t.sensorErrorDesc}</p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => setSensorError(false)}
              >
                {t.retry}
              </button>
            </section>
          ) : isLoading ? (
            <DashboardSkeleton />
          ) : (
            <SafeViewTransition
              enter="gd-page-enter"
              exit="gd-page-exit"
              disabled={isLowCarbon}
            >
              <Suspense fallback={<DashboardSkeleton />}>
                {route === '/' ? (
                  <OverviewPage
                    devices={devices}
                    history={history}
                    kpis={kpis}
                    rooms={rooms}
                    thresholdWatts={prefs.powerThresholdWatts}
                    locale={prefs.locale}
                    theme={prefs.theme}
                    t={t}
                    onToggleDevice={handleToggleDevice}
                    onChangeIntensity={handleChangeIntensity}
                  />
                ) : route === '/devices' ? (
                  <DevicesPage
                    devices={devices}
                    locale={prefs.locale}
                    t={t}
                    disableMotion={isLowCarbon}
                    searchQuery={searchQuery}
                    roomFilter={roomFilter}
                    statusFilter={statusFilter}
                    onSearchChange={setSearchQuery}
                    onRoomFilterChange={setRoomFilter}
                    onStatusFilterChange={setStatusFilter}
                    onToggleDevice={handleToggleDevice}
                    onChangeIntensity={handleChangeIntensity}
                    onSaveDevice={handleSaveDevice}
                    onDeleteDevice={handleDeleteDevice}
                    onRestoreSeed={handleResetAll}
                  />
                ) : route === '/eco-audit' ? (
                  <EcoAuditPage
                    devices={devices}
                    history={history}
                    theme={prefs.theme}
                    locale={prefs.locale}
                    t={t}
                    onApplyRecommendation={handleApplyRecommendation}
                  />
                ) : (
                  <SettingsPage
                    prefs={prefs}
                    t={t}
                    onChangeLocale={handleChangeLocale}
                    onChangeTheme={handleChangeTheme}
                    onUpdatePrefs={(partial) => setPrefs((prev) => ({ ...prev, ...partial }))}
                    onExportJson={handleExportJson}
                    onResetAll={handleResetAll}
                    onSimulateLoading={triggerLoadingPreview}
                    onSimulateError={() => setSensorError(true)}
                  />
                )}
              </Suspense>
            </SafeViewTransition>
          )}
        </main>

        <footer className="app-footer">
          <span>{t.footerNote}</span>
          <span className="mono-num">
            <bdi>v1.0.0 · React + Vite + TS</bdi>
          </span>
        </footer>
      </div>

      {/* Frosted Midnight Mobile Bottom Tab Bar */}
      <nav className="mobile-nav" aria-label="Mobile Navigation">
        {navItems.map((item) => (
          <button
            key={item.path}
            type="button"
            className="mobile-nav-btn"
            aria-current={route === item.path ? 'page' : undefined}
            onClick={() => navigate(item.path)}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <ToastRegion toasts={toasts} onDismiss={dismissToast} closeLabel={t.close} />
    </div>
  );
}
