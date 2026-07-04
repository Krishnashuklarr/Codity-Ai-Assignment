import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Terminal, RefreshCw, X } from 'lucide-react';

interface LogsModalProps {
  jobId: number;
  onClose: () => void;
}

export const LogsModal: React.FC<LogsModalProps> = ({ jobId, onClose }) => {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchLogs = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getJobLogs(jobId);
      setLogs(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch logs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [jobId]);

  return (
    <div style={styles.overlay}>
      <div className="glass-card fade-in" style={styles.modal}>
        <div style={styles.header}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              backgroundColor: 'rgba(99, 102, 241, 0.1)',
              border: '1px solid rgba(99, 102, 241, 0.2)',
            }}>
              <Terminal size={18} style={{ color: 'var(--color-primary)' }} />
            </div>
            <div>
              <h3 style={styles.title}>Job Execution Console</h3>
              <p style={styles.subtitle}>Execution History for Job #{jobId}</p>
            </div>
          </div>
          <div style={styles.headerActions}>
            <button onClick={fetchLogs} className="btn-secondary" style={styles.headerBtn}>
              <RefreshCw size={13} style={{ animation: loading ? 'spin 1s linear infinite' : 'none' }} />
              Refresh
            </button>
            <button onClick={onClose} className="btn-secondary" style={{ ...styles.headerBtn, color: 'var(--color-danger)', borderColor: 'rgba(244, 63, 94, 0.2)', backgroundColor: 'rgba(244, 63, 94, 0.03)' }}>
              <X size={13} />
              Close
            </button>
          </div>
        </div>

        <div style={styles.consoleContainer}>
          {loading && (
            <div style={styles.statusText}>
              <RefreshCw size={16} style={{ animation: 'spin 1s linear infinite', marginRight: 8 }} />
              Streaming execution logs...
            </div>
          )}
          {error && <div style={{ ...styles.statusText, color: 'var(--color-danger)' }}>{error}</div>}
          
          {!loading && !error && logs.length === 0 && (
            <div style={styles.statusText}>No logs recorded for this job execution.</div>
          )}

          {!loading && logs.length > 0 && (
            <pre style={styles.console}>
              {logs.map((log, idx) => (
                <div key={idx} style={styles.logLine}>
                  <span style={styles.logTime}>[{new Date(log.createdAt).toISOString()}]</span>
                  <span style={getLogLevelStyle(log.logLevel)}>[{log.logLevel}]</span>
                  <span style={styles.logMsg}>{log.message}</span>
                </div>
              ))}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
};

const getLogLevelStyle = (level: string): React.CSSProperties => {
  const base = {
    marginRight: '8px',
    fontWeight: 'bold' as const,
    fontSize: '11px',
    letterSpacing: '0.02em',
  };
  if (level === 'ERROR') return { ...base, color: 'var(--color-danger)' };
  if (level === 'WARN') return { ...base, color: 'var(--color-warning)' };
  return { ...base, color: 'var(--color-success)' };
};

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(5, 7, 12, 0.8)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    padding: '24px',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
  },
  modal: {
    width: '100%',
    maxWidth: '850px',
    height: '600px',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    boxShadow: '0 32px 72px rgba(0, 0, 0, 0.8), 0 0 32px rgba(99, 102, 241, 0.05)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
    paddingBottom: '18px',
    marginBottom: '20px',
  },
  title: {
    fontSize: '20px',
    color: 'var(--text-primary)',
    fontWeight: 700,
    fontFamily: 'var(--font-title)',
    letterSpacing: '-0.01em',
  },
  subtitle: {
    fontSize: '12px',
    color: 'var(--text-secondary)',
  },
  headerActions: {
    display: 'flex',
    gap: '12px',
  },
  headerBtn: {
    padding: '8px 16px',
    fontSize: '13px',
    borderRadius: '8px',
  },
  consoleContainer: {
    flex: 1,
    backgroundColor: '#030508',
    border: '1px solid rgba(255, 255, 255, 0.04)',
    borderRadius: '12px',
    padding: '18px',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
  },
  statusText: {
    margin: 'auto',
    color: 'var(--text-secondary)',
    fontSize: '14px',
    display: 'flex',
    alignItems: 'center',
  },
  console: {
    fontFamily: 'var(--font-mono)',
    fontSize: '12.5px',
    lineHeight: '1.7',
    whiteSpace: 'pre-wrap',
  },
  logLine: {
    display: 'flex',
    marginBottom: '6px',
  },
  logTime: {
    color: 'var(--text-muted)',
    marginRight: '8px',
    userSelect: 'none',
  },
  logMsg: {
    color: '#e5e7eb',
    wordBreak: 'break-all',
  },
};
