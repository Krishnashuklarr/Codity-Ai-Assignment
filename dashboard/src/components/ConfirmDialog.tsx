import React from 'react';
import { AlertTriangle, HelpCircle } from 'lucide-react';

interface ConfirmDialogProps {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  danger = false,
  onConfirm,
  onCancel,
}) => {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(5, 7, 12, 0.8)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2000,
        padding: '24px',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      }}
      onClick={onCancel}
    >
      <div
        className="glass-card fade-in"
        style={{
          width: '100%',
          maxWidth: '440px',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
          padding: '32px',
          boxShadow: '0 32px 72px rgba(0, 0, 0, 0.8), 0 0 24px rgba(255, 255, 255, 0.02)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Icon + Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            backgroundColor: danger ? 'rgba(244, 63, 94, 0.1)' : 'rgba(99, 102, 241, 0.1)',
            border: danger ? '1px solid rgba(244, 63, 94, 0.2)' : '1px solid rgba(99, 102, 241, 0.2)',
          }}>
            {danger ? (
              <AlertTriangle size={20} style={{ color: 'var(--color-danger)' }} />
            ) : (
              <HelpCircle size={20} style={{ color: 'var(--color-primary)' }} />
            )}
          </div>
          <h3 style={{ fontSize: '18px', fontWeight: 700, fontFamily: 'var(--font-title)', letterSpacing: '-0.01em' }}>{title}</h3>
        </div>

        {/* Message */}
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{message}</p>

        {/* Actions */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '4px' }}>
          <button className="btn-secondary" style={{ padding: '10px 20px', borderRadius: '8px' }} onClick={onCancel}>
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            style={{
              background: danger
                ? 'linear-gradient(135deg, var(--color-danger) 0%, #be123c 100%)'
                : 'linear-gradient(135deg, var(--color-primary) 0%, #4f46e5 100%)',
              color: 'white',
              border: 'none',
              padding: '10px 22px',
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: '14px',
              cursor: 'pointer',
              boxShadow: danger
                ? '0 4px 14px rgba(244,63,94,0.3)'
                : '0 4px 14px rgba(99,102,241,0.3)',
              fontFamily: 'var(--font-title)',
              transition: 'all 0.2s',
            }}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
