export type Locale = 'ar' | 'fr';

export type ThemeMode = 'dark' | 'light' | 'low-carbon';

export type RoutePath = '/' | '/devices' | '/eco-audit' | '/settings';

export type RoomId = 'living' | 'kitchen' | 'office' | 'bedroom';

export type DeviceCategory =
  | 'climate'
  | 'lighting'
  | 'computing'
  | 'appliance'
  | 'media'
  | 'network';

export type EcoGrade = 'A' | 'B' | 'C' | 'D' | 'E';

export interface SmartDevice {
  id: string;
  nameAr: string;
  nameFr: string;
  room: RoomId;
  category: DeviceCategory;
  isOn: boolean;
  /** Rated maximum power in Watts when at 100% intensity */
  maxWatts: number;
  /** Standby phantom power in Watts when off */
  standbyWatts: number;
  /** Current intensity percentage (10 - 100) for dimmable/variable devices */
  intensity: number;
  /** Whether the device supports intensity slider control */
  supportsIntensity: boolean;
  /** Daily average active hours used for kWh projection */
  dailyHours: number;
  /** Last updated ISO timestamp */
  updatedAt: string;
}

export interface HistoryRecord {
  id: string;
  timestamp: string;
  room: RoomId;
  watts: number;
  kwh: number;
  carbonGrams: number;
  ecoGrade: EcoGrade;
  activeDevices: number;
  mode: ThemeMode;
}

export interface AppPreferences {
  locale: Locale;
  theme: ThemeMode;
  alertsEnabled: boolean;
  powerThresholdWatts: number;
  liveTelemetryIntervalMs: number;
}

export interface ToastItem {
  id: string;
  message: string;
  tone: 'info' | 'success' | 'warning' | 'danger';
  actionLabel?: string;
  onAction?: () => void;
}

export interface KpiSummary {
  totalWatts: number;
  activeWatts: number;
  standbyWatts: number;
  projectedDailyKwh: number;
  carbonGramsPerHour: number;
  ecoScore: number;
  ecoGrade: EcoGrade;
  activeCount: number;
  totalCount: number;
  wattsDeltaPercent: number;
  carbonDeltaPercent: number;
}

export interface RoomConsumption {
  room: RoomId;
  watts: number;
  sharePercent: number;
  activeDevices: number;
  totalDevices: number;
}

export interface SessionAuditMetrics {
  estimatedTransferKb: number;
  domNodes: number;
  sessionCarbonMg: number;
  modeEfficiencyScore: number;
  ecoGrade: EcoGrade;
  pollingActive: boolean;
  animationsEnabled: boolean;
}

export interface EcoRecommendation {
  id: string;
  impact: 'high' | 'medium' | 'low';
  savingsWatts?: number;
  titleKey: string;
  descKey: string;
  actionType: 'enable-low-carbon' | 'dim-high-consumers' | 'standby-trim' | 'optimize-hvac';
  applicable: boolean;
}
