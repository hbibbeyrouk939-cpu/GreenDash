import { DEFAULT_PREFERENCES, SEED_DEVICES, generateSeedHistory } from '../data/seed';
import type { AppPreferences, HistoryRecord, SmartDevice } from '../types/greendash';

const STORAGE_KEYS = {
  devices: 'greendash:v1:devices',
  history: 'greendash:v1:history',
  prefs: 'greendash:v1:prefs',
} as const;

function safeGet<T>(key: string, fallback: () => T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback();
    return JSON.parse(raw) as T;
  } catch {
    return fallback();
  }
}

function safeSet<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage quota or private browsing mode — fail silently without crashing UI
  }
}

export const storageService = {
  loadDevices(): SmartDevice[] {
    const devices = safeGet<SmartDevice[]>(STORAGE_KEYS.devices, () => [...SEED_DEVICES]);
    return Array.isArray(devices) ? devices : [...SEED_DEVICES];
  },

  saveDevices(devices: SmartDevice[]): void {
    safeSet(STORAGE_KEYS.devices, devices);
  },

  loadHistory(): HistoryRecord[] {
    const history = safeGet<HistoryRecord[]>(STORAGE_KEYS.history, generateSeedHistory);
    return Array.isArray(history) && history.length > 0 ? history : generateSeedHistory();
  },

  saveHistory(history: HistoryRecord[]): void {
    safeSet(STORAGE_KEYS.history, history);
  },

  loadPreferences(): AppPreferences {
    const stored = safeGet<Partial<AppPreferences>>(STORAGE_KEYS.prefs, () => DEFAULT_PREFERENCES);
    return {
      ...DEFAULT_PREFERENCES,
      ...stored,
    };
  },

  savePreferences(prefs: AppPreferences): void {
    safeSet(STORAGE_KEYS.prefs, prefs);
  },

  resetAll(): {
    devices: SmartDevice[];
    history: HistoryRecord[];
    prefs: AppPreferences;
  } {
    const devices = [...SEED_DEVICES];
    const history = generateSeedHistory();
    const prefs = { ...DEFAULT_PREFERENCES };
    this.saveDevices(devices);
    this.saveHistory(history);
    this.savePreferences(prefs);
    return { devices, history, prefs };
  },

  exportPayload(devices: SmartDevice[], history: HistoryRecord[], prefs: AppPreferences): string {
    return JSON.stringify(
      {
        schemaVersion: '1.0.0',
        exportedAt: new Date().toISOString(),
        preferences: prefs,
        devices,
        history,
      },
      null,
      2
    );
  },
};
