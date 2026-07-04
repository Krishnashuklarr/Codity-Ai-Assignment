import React, { useState } from 'react';
import { api } from '../services/api';
import { Cpu, Lock, User, Mail, LogIn } from 'lucide-react';

interface LoginProps {
  onLoginSuccess: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isRegister) {
        await api.register({ username, password, email });
        setIsRegister(false);
        setError('Registration successful! Please login.');
      } else {
        await api.login({ username, password });
        onLoginSuccess();
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div className="glass-card fade-in" style={styles.card}>
        <div style={styles.logoContainer}>
          <div style={styles.logoBadgeContainer}>
            <Cpu size={40} style={{ color: 'var(--color-primary)' }} />
          </div>
          <h2 style={styles.title}>KRONOS</h2>
          <p style={styles.subtitle}>Distributed Background Execution Platform</p>
        </div>

        <div style={styles.tabs}>
          <button
            onClick={() => { setIsRegister(false); setError(''); }}
            style={{
              ...styles.tab,
              color: !isRegister ? 'var(--color-primary)' : 'var(--text-secondary)',
              borderBottom: !isRegister ? '2px solid var(--color-primary)' : '2px solid transparent'
            }}
          >
            Sign In
          </button>
          <button
            onClick={() => { setIsRegister(true); setError(''); }}
            style={{
              ...styles.tab,
              color: isRegister ? 'var(--color-primary)' : 'var(--text-secondary)',
              borderBottom: isRegister ? '2px solid var(--color-primary)' : '2px solid transparent'
            }}
          >
            Register
          </button>
        </div>

        {error && (
          <div style={{
            ...styles.errorAlert,
            backgroundColor: error.includes('successful') ? 'var(--color-success-glow)' : 'var(--color-danger-glow)',
            borderColor: error.includes('successful') ? 'var(--color-success)' : 'var(--color-danger)',
            color: error.includes('successful') ? 'var(--color-success)' : 'var(--color-danger)'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>
              <User size={12} style={{ marginRight: 4 }} />
              Username
            </label>
            <div style={styles.inputWrapper}>
              <input
                type="text"
                className="glass-input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                placeholder="Enter your username"
                style={styles.inputWithPadding}
              />
            </div>
          </div>

          {isRegister && (
            <div style={styles.formGroup}>
              <label style={styles.label}>
                <Mail size={12} style={{ marginRight: 4 }} />
                Email Address
              </label>
              <div style={styles.inputWrapper}>
                <input
                  type="email"
                  className="glass-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="email@example.com"
                  style={styles.inputWithPadding}
                />
              </div>
            </div>
          )}

          <div style={styles.formGroup}>
            <label style={styles.label}>
              <Lock size={12} style={{ marginRight: 4 }} />
              Password
            </label>
            <div style={styles.inputWrapper}>
              <input
                type="password"
                className="glass-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                style={styles.inputWithPadding}
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary"
            disabled={loading}
            style={styles.submitBtn}
          >
            <LogIn size={16} />
            {loading ? 'Processing...' : isRegister ? 'Create Account' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    padding: '24px',
    background: 'radial-gradient(ellipse at bottom, #0f1524 0%, #05070c 100%)',
  },
  card: {
    width: '100%',
    maxWidth: '420px',
    padding: '40px',
    boxShadow: '0 24px 64px rgba(0, 0, 0, 0.8), 0 0 32px rgba(99, 102, 241, 0.05)',
  },
  logoContainer: {
    textAlign: 'center',
    marginBottom: '32px',
  },
  logoBadgeContainer: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '64px',
    height: '64px',
    borderRadius: '16px',
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    border: '1px solid rgba(99, 102, 241, 0.2)',
    boxShadow: '0 0 20px rgba(99, 102, 241, 0.15)',
    marginBottom: '16px',
  },
  title: {
    fontSize: '26px',
    fontWeight: 800,
    fontFamily: 'var(--font-title)',
    color: 'var(--text-primary)',
    marginBottom: '6px',
    letterSpacing: '-0.02em',
  },
  subtitle: {
    fontSize: '13px',
    color: 'var(--text-secondary)',
  },
  tabs: {
    display: 'flex',
    borderBottom: '1px solid var(--border-color)',
    marginBottom: '28px',
  },
  tab: {
    flex: 1,
    padding: '12px',
    background: 'none',
    border: 'none',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    outline: 'none',
    transition: 'all 0.25s ease',
    fontFamily: 'var(--font-title)',
  },
  errorAlert: {
    padding: '12px 16px',
    borderRadius: '10px',
    fontSize: '13px',
    border: '1px solid',
    marginBottom: '24px',
    lineHeight: 1.4,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '11px',
    fontWeight: 700,
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    display: 'flex',
    alignItems: 'center',
  },
  inputWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  inputWithPadding: {
    fontSize: '14px',
    padding: '12px 16px',
  },
  submitBtn: {
    marginTop: '12px',
    width: '100%',
    padding: '14px 20px',
    borderRadius: '10px',
  },
};
