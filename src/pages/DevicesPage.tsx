import { useMemo, useState } from 'react';
import { DeviceDetailModal, DeviceFormModal } from '../components/DeviceModal';
import { PlusIcon } from '../components/Icons';
import { SafeViewTransition } from '../components/SafeViewTransition';
import type { TranslationDictionary } from '../i18n/translations';
import { computeDeviceWatts } from '../services/metrics';
import type { Locale, RoomId, SmartDevice } from '../types/greendash';

interface DevicesPageProps {
  devices: SmartDevice[];
  locale: Locale;
  t: TranslationDictionary;
  disableMotion: boolean;
  searchQuery: string;
  roomFilter: RoomId | 'all';
  statusFilter: 'all' | 'on' | 'off';
  onSearchChange: (q: string) => void;
  onRoomFilterChange: (r: RoomId | 'all') => void;
  onStatusFilterChange: (s: 'all' | 'on' | 'off') => void;
  onToggleDevice: (id: string) => void;
  onChangeIntensity: (id: string, value: number) => void;
  onSaveDevice: (data: Omit<SmartDevice, 'id' | 'updatedAt'>, existingId?: string) => void;
  onDeleteDevice: (id: string) => void;
  onRestoreSeed: () => void;
}

export default function DevicesPage({
  devices,
  locale,
  t,
  disableMotion,
  searchQuery,
  roomFilter,
  statusFilter,
  onSearchChange,
  onRoomFilterChange,
  onStatusFilterChange,
  onToggleDevice,
  onChangeIntensity,
  onSaveDevice,
  onDeleteDevice,
  onRestoreSeed,
}: DevicesPageProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [editingDevice, setEditingDevice] = useState<SmartDevice | null>(null);
  const [detailDevice, setDetailDevice] = useState<SmartDevice | null>(null);
  const [pendingDelete, setPendingDelete] = useState<SmartDevice | null>(null);

  const filteredDevices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return devices.filter((dev) => {
      if (roomFilter !== 'all' && dev.room !== roomFilter) return false;
      if (statusFilter === 'on' && !dev.isOn) return false;
      if (statusFilter === 'off' && dev.isOn) return false;
      if (!q) return true;
      return (
        dev.nameAr.toLowerCase().includes(q) ||
        dev.nameFr.toLowerCase().includes(q) ||
        t.categories[dev.category].toLowerCase().includes(q) ||
        t.rooms[dev.room].toLowerCase().includes(q)
      );
    });
  }, [devices, roomFilter, statusFilter, searchQuery, t]);

  return (
    <section aria-labelledby="devices-heading">
      <div className="page-header">
        <div>
          <h1 id="devices-heading" className="page-title">
            {t.devicesTitle}
          </h1>
          <p className="page-subtitle">{t.devicesSubtitle}</p>
        </div>
        <button
          type="button"
          className="btn-primary"
          onClick={() => {
            setEditingDevice(null);
            setFormOpen(true);
          }}
        >
          <PlusIcon />
          <span>{t.addDevice}</span>
        </button>
      </div>

      {/* Filter & Search Toolbar (state lifted so language toggle preserves filters) */}
      <div className="toolbar" role="search">
        <label htmlFor="device-search" className="sr-only">
          {t.searchPlaceholder}
        </label>
        <input
          id="device-search"
          type="search"
          className="input search-input"
          placeholder={t.searchPlaceholder}
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />

        <label htmlFor="room-filter" className="sr-only">
          {t.fieldRoom}
        </label>
        <select
          id="room-filter"
          className="select"
          value={roomFilter}
          onChange={(e) => onRoomFilterChange(e.target.value as RoomId | 'all')}
        >
          <option value="all">{t.filterAllRooms}</option>
          {(['living', 'kitchen', 'office', 'bedroom'] as RoomId[]).map((r) => (
            <option key={r} value={r}>
              {t.rooms[r]}
            </option>
          ))}
        </select>

        <label htmlFor="status-filter" className="sr-only">
          {t.filterAllStatus}
        </label>
        <select
          id="status-filter"
          className="select"
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value as 'all' | 'on' | 'off')}
        >
          <option value="all">{t.filterAllStatus}</option>
          <option value="on">{t.filterOn}</option>
          <option value="off">{t.filterOff}</option>
        </select>
      </div>

      {/* Empty States */}
      {devices.length === 0 ? (
        <div className="card state-panel">
          <h2 className="card-title">{t.emptyDevicesTitle}</h2>
          <p className="page-subtitle">{t.emptyDevicesDesc}</p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                setEditingDevice(null);
                setFormOpen(true);
              }}
            >
              {t.addDevice}
            </button>
            <button type="button" className="pill-btn" onClick={onRestoreSeed}>
              {t.restoreSeed}
            </button>
          </div>
        </div>
      ) : filteredDevices.length === 0 ? (
        <div className="card state-panel">
          <h2 className="card-title">{t.emptyFilterTitle}</h2>
          <p className="page-subtitle">{t.emptyFilterDesc}</p>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              onSearchChange('');
              onRoomFilterChange('all');
              onStatusFilterChange('all');
            }}
          >
            {t.clearFilters}
          </button>
        </div>
      ) : (
        <div className="devices-grid">
          {filteredDevices.map((dev) => {
            const currentW = computeDeviceWatts(dev);
            const name = locale === 'ar' ? dev.nameAr : dev.nameFr;
            return (
              <SafeViewTransition
                key={dev.id}
                name={detailDevice?.id === dev.id ? undefined : `device-card-${dev.id}`}
                share="gd-morph"
                disabled={disableMotion}
              >
                <article className="card device-card">
                  <div className="device-head">
                    <div>
                      <h2 className="device-name">{name}</h2>
                      <div className="device-meta">
                        <span className="tag">{t.rooms[dev.room]}</span>
                        <span className="tag">{t.categories[dev.category]}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={dev.isOn}
                      aria-label={`${name} — ${dev.isOn ? t.filterOn : t.filterOff}`}
                      className="switch-btn"
                      onClick={() => onToggleDevice(dev.id)}
                    >
                      <span className="switch-track">
                        <span className="switch-thumb" />
                      </span>
                    </button>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <span className="kpi-value mono-num" style={{ fontSize: '1.35rem' }}>
                      <bdi>{currentW} W</bdi>
                    </span>
                    <span className="card-subtitle">
                      {dev.isOn ? t.filterOn : `${t.filterOff} · ${t.standbyLabel}`}
                    </span>
                  </div>

                  {dev.supportsIntensity ? (
                    <div className="slider-row">
                      <div className="slider-label-row">
                        <label htmlFor={`slider-${dev.id}`}>{t.intensityLabel}</label>
                        <bdi>{dev.intensity}%</bdi>
                      </div>
                      <input
                        id={`slider-${dev.id}`}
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

                  <div className="device-actions">
                    <button
                      type="button"
                      className="pill-btn"
                      onClick={() => setDetailDevice(dev)}
                    >
                      {t.detailsBtn}
                    </button>
                    <button
                      type="button"
                      className="pill-btn"
                      onClick={() => {
                        setEditingDevice(dev);
                        setFormOpen(true);
                      }}
                    >
                      {t.editDevice}
                    </button>
                    <button
                      type="button"
                      className="btn-danger"
                      onClick={() => setPendingDelete(dev)}
                    >
                      {t.deleteDevice}
                    </button>
                  </div>
                </article>
              </SafeViewTransition>
            );
          })}
        </div>
      )}

      {/* Add / Edit Modal */}
      {formOpen ? (
        <DeviceFormModal
          initialDevice={editingDevice}
          t={t}
          onClose={() => {
            setFormOpen(false);
            setEditingDevice(null);
          }}
          onSave={(payload, existingId) => {
            onSaveDevice(payload, existingId);
            setFormOpen(false);
            setEditingDevice(null);
          }}
        />
      ) : null}

      {/* Shared-Element Detail Modal */}
      {detailDevice ? (
        <DeviceDetailModal
          device={detailDevice}
          locale={locale}
          t={t}
          disableMotion={disableMotion}
          onClose={() => setDetailDevice(null)}
          onEdit={(dev) => {
            setEditingDevice(dev);
            setFormOpen(true);
          }}
        />
      ) : null}

      {/* Explicit Delete Confirmation Modal */}
      {pendingDelete ? (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-confirm-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPendingDelete(null);
          }}
        >
          <div className="modal-panel" style={{ maxWidth: '420px' }}>
            <div className="modal-header">
              <h2 id="delete-confirm-title" className="card-title">
                {t.confirmDeleteTitle}
              </h2>
              <button
                type="button"
                className="icon-btn"
                aria-label={t.close}
                onClick={() => setPendingDelete(null)}
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <div className="modal-body">
              <p className="page-subtitle">{t.confirmDeleteDesc}</p>
              <strong>{locale === 'ar' ? pendingDelete.nameAr : pendingDelete.nameFr}</strong>
            </div>
            <div className="modal-footer">
              <button type="button" className="pill-btn" onClick={() => setPendingDelete(null)}>
                {t.cancel}
              </button>
              <button
                type="button"
                className="btn-danger"
                onClick={() => {
                  onDeleteDevice(pendingDelete.id);
                  setPendingDelete(null);
                }}
              >
                {t.confirmDeleteBtn}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
