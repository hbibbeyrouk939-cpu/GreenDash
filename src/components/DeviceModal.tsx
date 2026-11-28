import { useEffect, useState } from 'react';
import type { TranslationDictionary } from '../i18n/translations';
import { computeDeviceWatts, GRID_CARBON_FACTOR_G_PER_KWH } from '../services/metrics';
import type { DeviceCategory, Locale, RoomId, SmartDevice } from '../types/greendash';
import { SafeViewTransition } from './SafeViewTransition';

interface DeviceFormModalProps {
  initialDevice?: SmartDevice | null;
  t: TranslationDictionary;
  onSave: (device: Omit<SmartDevice, 'id' | 'updatedAt'>, existingId?: string) => void;
  onClose: () => void;
}

export function DeviceFormModal({ initialDevice, t, onSave, onClose }: DeviceFormModalProps) {
  const [nameAr, setNameAr] = useState(initialDevice?.nameAr ?? '');
  const [nameFr, setNameFr] = useState(initialDevice?.nameFr ?? '');
  const [room, setRoom] = useState<RoomId>(initialDevice?.room ?? 'living');
  const [category, setCategory] = useState<DeviceCategory>(initialDevice?.category ?? 'appliance');
  const [maxWatts, setMaxWatts] = useState(String(initialDevice?.maxWatts ?? 120));
  const [standbyWatts, setStandbyWatts] = useState(String(initialDevice?.standbyWatts ?? 1.5));
  const [dailyHours, setDailyHours] = useState(String(initialDevice?.dailyHours ?? 4));
  const [supportsIntensity, setSupportsIntensity] = useState(
    initialDevice?.supportsIntensity ?? true
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!nameAr.trim()) nextErrors.nameAr = t.validationRequired;
    if (!nameFr.trim()) nextErrors.nameFr = t.validationRequired;
    const wattsNum = Number(maxWatts);
    if (!Number.isFinite(wattsNum) || wattsNum < 1 || wattsNum > 5000) {
      nextErrors.maxWatts = t.validationWattsRange;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSave(
      {
        nameAr: nameAr.trim(),
        nameFr: nameFr.trim(),
        room,
        category,
        isOn: initialDevice?.isOn ?? true,
        maxWatts: wattsNum,
        standbyWatts: Math.max(0, Number(standbyWatts) || 0),
        intensity: initialDevice?.intensity ?? 70,
        supportsIntensity,
        dailyHours: Math.max(0.5, Math.min(24, Number(dailyHours) || 4)),
      },
      initialDevice?.id
    );
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="device-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <form className="modal-panel" onSubmit={handleSubmit} noValidate>
        <div className="modal-header">
          <h2 id="device-modal-title" className="card-title">
            {initialDevice ? t.editDevice : t.addDevice}
          </h2>
          <button type="button" className="icon-btn" aria-label={t.close} onClick={onClose}>
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="modal-body">
          <div className="form-field">
            <label htmlFor="dev-name-ar">{t.fieldNameAr}</label>
            <input
              id="dev-name-ar"
              className="input"
              value={nameAr}
              onChange={(e) => setNameAr(e.target.value)}
              aria-invalid={Boolean(errors.nameAr)}
              required
            />
            {errors.nameAr ? (
              <span className="field-error" role="alert">
                {errors.nameAr}
              </span>
            ) : null}
          </div>

          <div className="form-field">
            <label htmlFor="dev-name-fr">{t.fieldNameFr}</label>
            <input
              id="dev-name-fr"
              className="input"
              value={nameFr}
              onChange={(e) => setNameFr(e.target.value)}
              aria-invalid={Boolean(errors.nameFr)}
              required
            />
            {errors.nameFr ? (
              <span className="field-error" role="alert">
                {errors.nameFr}
              </span>
            ) : null}
          </div>

          <div className="two-col-grid" style={{ marginBottom: 0 }}>
            <div className="form-field">
              <label htmlFor="dev-room">{t.fieldRoom}</label>
              <select
                id="dev-room"
                className="select"
                value={room}
                onChange={(e) => setRoom(e.target.value as RoomId)}
              >
                {(['living', 'kitchen', 'office', 'bedroom'] as RoomId[]).map((r) => (
                  <option key={r} value={r}>
                    {t.rooms[r]}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="dev-category">{t.fieldCategory}</label>
              <select
                id="dev-category"
                className="select"
                value={category}
                onChange={(e) => setCategory(e.target.value as DeviceCategory)}
              >
                {(
                  ['climate', 'lighting', 'computing', 'appliance', 'media', 'network'] as DeviceCategory[]
                ).map((c) => (
                  <option key={c} value={c}>
                    {t.categories[c]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="two-col-grid" style={{ marginBottom: 0 }}>
            <div className="form-field">
              <label htmlFor="dev-max-watts">{t.fieldMaxWatts}</label>
              <input
                id="dev-max-watts"
                type="number"
                min={1}
                max={5000}
                className="input mono-num"
                value={maxWatts}
                onChange={(e) => setMaxWatts(e.target.value)}
                aria-invalid={Boolean(errors.maxWatts)}
              />
              {errors.maxWatts ? (
                <span className="field-error" role="alert">
                  {errors.maxWatts}
                </span>
              ) : null}
            </div>

            <div className="form-field">
              <label htmlFor="dev-standby">{t.fieldStandbyWatts}</label>
              <input
                id="dev-standby"
                type="number"
                min={0}
                max={100}
                step="0.1"
                className="input mono-num"
                value={standbyWatts}
                onChange={(e) => setStandbyWatts(e.target.value)}
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="dev-hours">{t.fieldDailyHours}</label>
            <input
              id="dev-hours"
              type="number"
              min={0.5}
              max={24}
              step="0.5"
              className="input mono-num"
              value={dailyHours}
              onChange={(e) => setDailyHours(e.target.value)}
            />
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', minHeight: '44px' }}>
            <input
              type="checkbox"
              checked={supportsIntensity}
              onChange={(e) => setSupportsIntensity(e.target.checked)}
              style={{ width: '20px', height: '20px', accentColor: 'var(--accent)' }}
            />
            <span>{t.fieldSupportsIntensity}</span>
          </label>
        </div>

        <div className="modal-footer">
          <button type="button" className="pill-btn" onClick={onClose}>
            {t.cancel}
          </button>
          <button type="submit" className="btn-primary">
            {t.save}
          </button>
        </div>
      </form>
    </div>
  );
}

interface DeviceDetailModalProps {
  device: SmartDevice;
  locale: Locale;
  t: TranslationDictionary;
  disableMotion: boolean;
  onClose: () => void;
  onEdit: (device: SmartDevice) => void;
}

export function DeviceDetailModal({
  device,
  locale,
  t,
  disableMotion,
  onClose,
  onEdit,
}: DeviceDetailModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const currentWatts = computeDeviceWatts(device);
  const dailyKwh = Number(((currentWatts * device.dailyHours) / 1000).toFixed(2));
  const carbonHour = Math.round((currentWatts / 1000) * GRID_CARBON_FACTOR_G_PER_KWH);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <SafeViewTransition
        name={`device-card-${device.id}`}
        share="gd-morph"
        disabled={disableMotion}
      >
        <div className="modal-panel">
          <div className="modal-header">
            <h2 id="detail-modal-title" className="card-title">
              {locale === 'ar' ? device.nameAr : device.nameFr}
            </h2>
            <button type="button" className="icon-btn" aria-label={t.close} onClick={onClose}>
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <div className="modal-body">
            <div className="device-meta">
              <span className="tag">{t.rooms[device.room]}</span>
              <span className="tag">{t.categories[device.category]}</span>
              <span className="tag">{device.isOn ? t.filterOn : t.filterOff}</span>
            </div>

            <div className="two-col-grid" style={{ marginBottom: 0 }}>
              <div className="card" style={{ padding: '12px' }}>
                <div className="card-subtitle">{t.kpiPower}</div>
                <div className="kpi-value mono-num" style={{ fontSize: '1.4rem' }}>
                  <bdi>{currentWatts} W</bdi>
                </div>
              </div>
              <div className="card" style={{ padding: '12px' }}>
                <div className="card-subtitle">{t.deviceDailyProjection}</div>
                <div className="kpi-value mono-num" style={{ fontSize: '1.4rem' }}>
                  <bdi>{dailyKwh} kWh</bdi>
                </div>
              </div>
              <div className="card" style={{ padding: '12px' }}>
                <div className="card-subtitle">{t.deviceCarbonHour}</div>
                <div className="kpi-value mono-num" style={{ fontSize: '1.4rem' }}>
                  <bdi>{carbonHour} gCO2e/h</bdi>
                </div>
              </div>
              <div className="card" style={{ padding: '12px' }}>
                <div className="card-subtitle">{t.standbyLabel}</div>
                <div className="kpi-value mono-num" style={{ fontSize: '1.4rem' }}>
                  <bdi>{device.standbyWatts} W</bdi>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="pill-btn" onClick={onClose}>
              {t.close}
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                onClose();
                onEdit(device);
              }}
            >
              {t.editDevice}
            </button>
          </div>
        </div>
      </SafeViewTransition>
    </div>
  );
}
