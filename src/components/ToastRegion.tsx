import type { ToastItem } from '../types/greendash';

interface ToastRegionProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
  closeLabel: string;
}

export function ToastRegion({ toasts, onDismiss, closeLabel }: ToastRegionProps) {
  return (
    <div className="toast-region" role="status" aria-live="polite" aria-atomic="false">
      {toasts.map((toast) => (
        <div key={toast.id} className="toast-item" data-tone={toast.tone}>
          <span>{toast.message}</span>
          <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
            {toast.actionLabel && toast.onAction ? (
              <button
                type="button"
                className="pill-btn"
                style={{ minHeight: '36px', padding: '0 10px' }}
                onClick={() => {
                  toast.onAction?.();
                  onDismiss(toast.id);
                }}
              >
                {toast.actionLabel}
              </button>
            ) : null}
            <button
              type="button"
              className="icon-btn"
              style={{ minHeight: '36px', minWidth: '36px' }}
              aria-label={closeLabel}
              onClick={() => onDismiss(toast.id)}
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
