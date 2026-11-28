import type {
  EcoGrade,
  EcoRecommendation,
  HistoryRecord,
  KpiSummary,
  RoomConsumption,
  RoomId,
  SessionAuditMetrics,
  SmartDevice,
  ThemeMode,
} from '../types/greendash';

/** Grid carbon intensity in gCO2e per kWh (European/Mediterranean average mix) */
export const GRID_CARBON_FACTOR_G_PER_KWH = 295;

const ALL_ROOMS: RoomId[] = ['living', 'kitchen', 'office', 'bedroom'];

export function computeDeviceWatts(device: SmartDevice): number {
  if (!device.isOn) return device.standbyWatts;
  const factor = device.supportsIntensity ? device.intensity / 100 : 1;
  return Number((device.maxWatts * factor).toFixed(1));
}

export function computeEcoGrade(score: number): EcoGrade {
  if (score >= 82) return 'A';
  if (score >= 66) return 'B';
  if (score >= 50) return 'C';
  if (score >= 34) return 'D';
  return 'E';
}

export function computeKpis(
  devices: SmartDevice[],
  history: HistoryRecord[],
  theme: ThemeMode
): KpiSummary {
  let activeWatts = 0;
  let standbyWatts = 0;
  let projectedDailyKwh = 0;
  let activeCount = 0;

  for (let i = 0; i < devices.length; i += 1) {
    const dev = devices[i];
    if (dev.isOn) {
      const w = computeDeviceWatts(dev);
      activeWatts += w;
      activeCount += 1;
      projectedDailyKwh += (w * dev.dailyHours) / 1000;
    } else {
      standbyWatts += dev.standbyWatts;
      projectedDailyKwh += (dev.standbyWatts * 24) / 1000;
    }
  }

  const totalWatts = Number((activeWatts + standbyWatts).toFixed(1));
  const carbonGramsPerHour = Math.round((totalWatts / 1000) * GRID_CARBON_FACTOR_G_PER_KWH);

  // Baseline from latest 24 historical records
  const sampleCount = Math.min(24, history.length);
  let baselineWatts = 1100;
  if (sampleCount > 0) {
    let sum = 0;
    for (let i = 0; i < sampleCount; i += 1) {
      sum += history[i].watts;
    }
    baselineWatts = sum / sampleCount;
  }

  const wattsDeltaPercent =
    baselineWatts > 0 ? Math.round(((totalWatts - baselineWatts) / baselineWatts) * 100) : 0;
  const carbonDeltaPercent = wattsDeltaPercent;

  // Eco-Index score (0-100): rewards lower wattage, low standby waste, and Low-Carbon UI mode
  const loadPenalty = Math.min(68, (totalWatts / 2400) * 68);
  const standbyPenalty = Math.min(12, standbyWatts * 0.8);
  const modeBonus = theme === 'low-carbon' ? 10 : theme === 'dark' ? 4 : 0;
  const ecoScore = Math.max(8, Math.min(99, Math.round(96 - loadPenalty - standbyPenalty + modeBonus)));

  return {
    totalWatts,
    activeWatts: Number(activeWatts.toFixed(1)),
    standbyWatts: Number(standbyWatts.toFixed(1)),
    projectedDailyKwh: Number(projectedDailyKwh.toFixed(2)),
    carbonGramsPerHour,
    ecoScore,
    ecoGrade: computeEcoGrade(ecoScore),
    activeCount,
    totalCount: devices.length,
    wattsDeltaPercent,
    carbonDeltaPercent,
  };
}

export function computeRoomBreakdown(devices: SmartDevice[]): RoomConsumption[] {
  const map = new Map<RoomId, { watts: number; active: number; total: number }>();
  for (const room of ALL_ROOMS) {
    map.set(room, { watts: 0, active: 0, total: 0 });
  }

  let grandTotal = 0;
  for (const dev of devices) {
    const entry = map.get(dev.room);
    if (!entry) continue;
    const w = computeDeviceWatts(dev);
    entry.watts += w;
    entry.total += 1;
    if (dev.isOn) entry.active += 1;
    grandTotal += w;
  }

  return ALL_ROOMS.map((room) => {
    const entry = map.get(room)!;
    const sharePercent = grandTotal > 0 ? Math.round((entry.watts / grandTotal) * 100) : 0;
    return {
      room,
      watts: Number(entry.watts.toFixed(1)),
      sharePercent,
      activeDevices: entry.active,
      totalDevices: entry.total,
    };
  });
}

export function computeSessionAudit(
  theme: ThemeMode,
  domNodes: number,
  pollingActive: boolean
): SessionAuditMetrics {
  // Lightweight SPA budget metrics (zero external images, inline SVG, split chunks)
  const baseTransferKb = theme === 'low-carbon' ? 118 : 164;
  const effectiveNodes = Math.max(95, domNodes);
  // Estimated digital carbon per view in mgCO2e (Sustainable Web Design model scaled)
  const modeFactor = theme === 'low-carbon' ? 0.58 : theme === 'dark' ? 0.84 : 1.0;
  const sessionCarbonMg = Math.round((baseTransferKb * 0.42 + effectiveNodes * 0.04) * modeFactor);
  const modeEfficiencyScore = theme === 'low-carbon' ? 96 : theme === 'dark' ? 86 : 79;

  return {
    estimatedTransferKb: baseTransferKb,
    domNodes: effectiveNodes,
    sessionCarbonMg,
    modeEfficiencyScore,
    ecoGrade: computeEcoGrade(modeEfficiencyScore),
    pollingActive: theme === 'low-carbon' ? false : pollingActive,
    animationsEnabled: theme !== 'low-carbon',
  };
}

export function buildEcoRecommendations(
  devices: SmartDevice[],
  theme: ThemeMode
): EcoRecommendation[] {
  const highIntensityActive = devices.filter(
    (d) => d.isOn && d.supportsIntensity && d.intensity > 65
  );
  const hvacActive = devices.filter(
    (d) => d.isOn && d.category === 'climate' && d.intensity > 55
  );
  const standbySum = devices.reduce((acc, d) => acc + (d.isOn ? 0 : d.standbyWatts), 0);

  return [
    {
      id: 'rec-low-carbon',
      impact: 'high',
      titleKey: 'recLowCarbonTitle',
      descKey: 'recLowCarbonDesc',
      actionType: 'enable-low-carbon',
      applicable: theme !== 'low-carbon',
    },
    {
      id: 'rec-dim-high',
      impact: 'high',
      savingsWatts: Math.round(
        highIntensityActive.reduce((acc, d) => acc + d.maxWatts * ((d.intensity - 60) / 100), 0)
      ),
      titleKey: 'recDimHighTitle',
      descKey: 'recDimHighDesc',
      actionType: 'dim-high-consumers',
      applicable: highIntensityActive.length > 0,
    },
    {
      id: 'rec-hvac',
      impact: 'medium',
      savingsWatts: Math.round(
        hvacActive.reduce((acc, d) => acc + d.maxWatts * 0.15, 0)
      ),
      titleKey: 'recHvacTitle',
      descKey: 'recHvacDesc',
      actionType: 'optimize-hvac',
      applicable: hvacActive.length > 0,
    },
    {
      id: 'rec-standby',
      impact: 'low',
      savingsWatts: Math.round(standbySum),
      titleKey: 'recStandbyTitle',
      descKey: 'recStandbyDesc',
      actionType: 'standby-trim',
      applicable: standbySum > 3,
    },
  ];
}
