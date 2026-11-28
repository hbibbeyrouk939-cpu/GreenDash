import type { AppPreferences, EcoGrade, HistoryRecord, RoomId, SmartDevice } from '../types/greendash';

export const DEFAULT_PREFERENCES: AppPreferences = {
  locale: 'ar',
  theme: 'dark',
  alertsEnabled: true,
  powerThresholdWatts: 1800,
  liveTelemetryIntervalMs: 8000,
};

/** 12 realistic smart home devices distributed evenly across 4 rooms */
export const SEED_DEVICES: SmartDevice[] = [
  // Living Room (3 devices)
  {
    id: 'dev-01',
    nameAr: 'مكيّف الصالون العاكس',
    nameFr: 'Climatiseur Inverter Salon',
    room: 'living',
    category: 'climate',
    isOn: true,
    maxWatts: 1150,
    standbyWatts: 4,
    intensity: 62,
    supportsIntensity: true,
    dailyHours: 5.5,
    updatedAt: '2026-11-28T08:40:00Z',
  },
  {
    id: 'dev-02',
    nameAr: 'تلفاز OLED الذكي 55 بوصة',
    nameFr: 'Téléviseur OLED 55" Connecté',
    room: 'living',
    category: 'media',
    isOn: true,
    maxWatts: 165,
    standbyWatts: 2.5,
    intensity: 75,
    supportsIntensity: true,
    dailyHours: 4.0,
    updatedAt: '2026-11-28T08:30:00Z',
  },
  {
    id: 'dev-03',
    nameAr: 'إضاءة الصالون المحيطية LED',
    nameFr: 'Éclairage Ambiant LED Salon',
    room: 'living',
    category: 'lighting',
    isOn: true,
    maxWatts: 48,
    standbyWatts: 0.5,
    intensity: 55,
    supportsIntensity: true,
    dailyHours: 6.0,
    updatedAt: '2026-11-28T08:15:00Z',
  },

  // Kitchen (3 devices)
  {
    id: 'dev-04',
    nameAr: 'ثلاجة EcoCool الذكية',
    nameFr: 'Réfrigérateur EcoCool Connecté',
    room: 'kitchen',
    category: 'appliance',
    isOn: true,
    maxWatts: 210,
    standbyWatts: 0,
    intensity: 100,
    supportsIntensity: false,
    dailyHours: 10.0,
    updatedAt: '2026-11-28T08:00:00Z',
  },
  {
    id: 'dev-05',
    nameAr: 'غسالة الأطباق الموفرة',
    nameFr: 'Lave-Vaisselle Éco-Cycle',
    room: 'kitchen',
    category: 'appliance',
    isOn: false,
    maxWatts: 1350,
    standbyWatts: 1.8,
    intensity: 80,
    supportsIntensity: false,
    dailyHours: 1.2,
    updatedAt: '2026-11-27T21:10:00Z',
  },
  {
    id: 'dev-06',
    nameAr: 'شريط إضاءة سطح المطبخ',
    nameFr: 'Bandeau LED Plan de Travail',
    room: 'kitchen',
    category: 'lighting',
    isOn: true,
    maxWatts: 32,
    standbyWatts: 0.4,
    intensity: 70,
    supportsIntensity: true,
    dailyHours: 3.5,
    updatedAt: '2026-11-28T07:50:00Z',
  },

  // Office (3 devices)
  {
    id: 'dev-07',
    nameAr: 'محطة العمل وشاشة 4K',
    nameFr: 'Poste de Travail & Écran 4K',
    room: 'office',
    category: 'computing',
    isOn: true,
    maxWatts: 280,
    standbyWatts: 6.0,
    intensity: 85,
    supportsIntensity: true,
    dailyHours: 8.0,
    updatedAt: '2026-11-28T08:55:00Z',
  },
  {
    id: 'dev-08',
    nameAr: 'موجه الألياف وخادم NAS المنزلي',
    nameFr: 'Routeur Fibre & NAS Domestique',
    room: 'office',
    category: 'network',
    isOn: true,
    maxWatts: 54,
    standbyWatts: 0,
    intensity: 100,
    supportsIntensity: false,
    dailyHours: 24.0,
    updatedAt: '2026-11-28T09:00:00Z',
  },
  {
    id: 'dev-09',
    nameAr: 'مصباح المكتب المتكيف',
    nameFr: 'Lampe de Bureau Adaptative',
    room: 'office',
    category: 'lighting',
    isOn: false,
    maxWatts: 22,
    standbyWatts: 0.3,
    intensity: 60,
    supportsIntensity: true,
    dailyHours: 4.5,
    updatedAt: '2026-11-27T23:00:00Z',
  },

  // Bedroom (3 devices)
  {
    id: 'dev-10',
    nameAr: 'منقي الهواء الصامت',
    nameFr: 'Purificateur d’Air Silencieux',
    room: 'bedroom',
    category: 'climate',
    isOn: true,
    maxWatts: 68,
    standbyWatts: 1.0,
    intensity: 45,
    supportsIntensity: true,
    dailyHours: 9.0,
    updatedAt: '2026-11-28T06:30:00Z',
  },
  {
    id: 'dev-11',
    nameAr: 'سخان ذكي منخفض الاستهلاك',
    nameFr: 'Radiateur Connecté Basse Conso',
    room: 'bedroom',
    category: 'climate',
    isOn: false,
    maxWatts: 950,
    standbyWatts: 2.0,
    intensity: 50,
    supportsIntensity: true,
    dailyHours: 2.5,
    updatedAt: '2026-11-27T22:45:00Z',
  },
  {
    id: 'dev-12',
    nameAr: 'إضاءة النوم الدافئة',
    nameFr: 'Éclairage Nocturne Doux',
    room: 'bedroom',
    category: 'lighting',
    isOn: false,
    maxWatts: 18,
    standbyWatts: 0.3,
    intensity: 35,
    supportsIntensity: true,
    dailyHours: 2.0,
    updatedAt: '2026-11-27T23:30:00Z',
  },
];

function gradeForWatts(watts: number): EcoGrade {
  if (watts <= 750) return 'A';
  if (watts <= 1150) return 'B';
  if (watts <= 1550) return 'C';
  if (watts <= 2000) return 'D';
  return 'E';
}

/** Deterministic generator for 120 hourly historical consumption & carbon records (5 days) */
export function generateSeedHistory(): HistoryRecord[] {
  const rooms: RoomId[] = ['living', 'kitchen', 'office', 'bedroom'];
  const baseEpoch = Date.parse('2026-11-28T09:00:00Z');
  const records: HistoryRecord[] = [];

  for (let i = 0; i < 120; i += 1) {
    const ts = new Date(baseEpoch - i * 3600 * 1000);
    const hour = ts.getUTCHours();
    // Diurnal wave: lower at night (0-6), peak in evening (18-22)
    const diurnal =
      hour >= 18 && hour <= 22
        ? 1.38
        : hour >= 9 && hour <= 17
        ? 1.05
        : hour >= 0 && hour <= 5
        ? 0.52
        : 0.85;
    // Deterministic pseudo-variation
    const wave = ((i * 37 + 13) % 29) - 14;
    const watts = Math.round(980 * diurnal + wave * 14);
    const kwh = Number((watts / 1000).toFixed(2));
    // Grid emission factor: 295 gCO2e / kWh
    const carbonGrams = Math.round(kwh * 295);
    const room = rooms[i % rooms.length];
    const activeDevices = Math.max(3, Math.min(11, Math.round(5 + diurnal * 3 + (i % 3) - 1)));
    const mode = i % 9 === 0 ? 'low-carbon' : i % 4 === 0 ? 'light' : 'dark';

    records.push({
      id: `hist-${String(120 - i).padStart(3, '0')}`,
      timestamp: ts.toISOString(),
      room,
      watts,
      kwh,
      carbonGrams,
      ecoGrade: gradeForWatts(watts),
      activeDevices,
      mode,
    });
  }

  return records;
}
