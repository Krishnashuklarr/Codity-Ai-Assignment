import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
}

interface ToastItemProps {
  toast: Toast;
  onRemove: (id: string) => void;
}

const ICONS: Record<ToastType, React.ReactNode> = {
  success: <CheckCircle2 size={16} style={{ color: 'var(--color-success)' }} />,
  error: <AlertCircle size={16} style={{ color: 'var(--color-danger)' }} />,
  info: <Info size={16} style={{ color: 'var(--color-secondary)' }} />,
  warning: <AlertTriangle size={16} style={{ color: 'var(--color-warning)' }} />,
};

const COLORS: Record<ToastType, { bg: string; border: string; text: string }> = {
  success: {
    bg: 'rgba(16, 185, 129, 0.08)',
    border: 'rgba(16, 185, 129, 0.25)',
    text: '#34d399',
  },
  error: {
    bg: 'rgba(244, 63, 94, 0.08)',
    border: 'rgba(244, 63, 94, 0.25)',
    text: '#fda4af',
  },
  info: {
    bg: 'rgba(99, 102, 241, 0.08)',
    border: 'rgba(99, 102, 241, 0.25)',
    text: '#a5b4fc',
  },
  warning: {
    bg: 'rgba(245, 158, 11, 0.08)',
    border: 'rgba(245, 158, 11, 0.25)',
    text: '#fde047',
  },
};

const ToastItem: React.FC<ToastItemProps> = ({ toast, onRemove }) => {
  const colors = COLORS[toast.type];

  useEffect(() => {
    const timer = setTimeout(() => onRemove(toast.id), 4000);
    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  return (
    <div
      className="toast-item"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '14px 18px',
        borderRadius: '12px',
        backgroundColor: colors.bg,
        border: `1px solid ${colors.border}`,
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        boxShadow: '0 12px 32px rgba(0,0,0,0.5)',
        minWidth: '300px',
        maxWidth: '420px',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
      }}
      onClick={() => onRemove(toast.id)}
    >
      <span style={{ display: 'flex', flexShrink: 0 }}>{ICONS[toast.type]}</span>
      <span style={{ fontSize: '13.5px', color: 'var(--text-primary)', flex: 1, lineHeight: 1.4, fontWeight: 500 }}>
        {toast.message}
      </span>
      <span style={{ display: 'flex', flexShrink: 0, opacity: 0.4, transition: 'opacity 0.2s' }} className="toast-close">
        <X size={14} />
      </span>
    </div>
  );
};

interface ToastContainerProps {
  toasts: Toast[];
  onRemove: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onRemove }) => {
  if (toasts.length === 0) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: '92px',
        right: '24px',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        pointerEvents: 'none',
      }}
    >
      {toasts.map(toast => (
        <div key={toast.id} style={{ pointerEvents: 'all' }}>
          <ToastItem toast={toast} onRemove={onRemove} />
        </div>
      ))}
    </div>
  );
};
