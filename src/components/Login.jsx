import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { resolveUser } from '../data/testUsers';
import styles from './Login.module.css';

export default function Login() {
  const { dispatch } = useApp();
  const [profile, setProfile] = useState('owner');
  const [email, setEmail]     = useState('');
  const [pass, setPass]       = useState('');
  const [loading, setLoading] = useState(false);

  function handleLogin() {
    setLoading(true);
    setTimeout(() => {
      const user = resolveUser(email || 'usuario@canisalud.co', profile);
      dispatch({ type: 'LOGIN', payload: user });
      setLoading(false);
    }, 900);
  }

  return (
    <div className={styles.wrapper}>
      {loading && (
        <div className="loading-overlay show">
          <div style={{ textAlign: 'center' }}>
            <div className="spinner" />
            <div style={{ color: 'white', marginTop: 16, fontSize: 14, opacity: 0.8 }}>
              Cargando tu cuenta…
            </div>
          </div>
        </div>
      )}

      <div className={styles.card}>
        <div className={styles.header}>
          <div className={styles.logo}>Cani<span>Salud</span> 360</div>
          <div className={styles.sub}>Accede a tu cuenta o regístrate</div>
        </div>

        <p className={styles.profileLabel}>¿Cuál es tu perfil?</p>
        <div className={styles.profileSelector}>
          {[
            { id: 'owner', icon: '🐕', label: 'Dueño de canino' },
            { id: 'vet',   icon: '🩺', label: 'Veterinario / Zootecnista' },
          ].map(p => (
            <div
              key={p.id}
              className={`${styles.profileBtn} ${profile === p.id ? styles.selected : ''}`}
              onClick={() => setProfile(p.id)}
            >
              <div className={styles.pIcon}>{p.icon}</div>
              <div className={styles.pLabel}>{p.label}</div>
            </div>
          ))}
        </div>

        <div className="form-group">
          <label className="form-label">Correo electrónico</label>
          <input
            className="form-input" type="email"
            placeholder="tucorreo@email.com"
            value={email} onChange={e => setEmail(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Contraseña</label>
          <input
            className="form-input" type="password"
            placeholder="••••••••"
            value={pass} onChange={e => setPass(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
          />
        </div>

        <div className={styles.hint}>
          💡 Prueba con <strong>carlos@demo.co</strong> / <strong>demo123</strong>
        </div>

        <button className="btn btn-primary btn-full" onClick={handleLogin}>
          Ingresar →
        </button>

        <div className={styles.footer}>
          ¿No tienes cuenta?{' '}
          <span className="link" onClick={handleLogin}>Regístrate gratis</span>
        </div>
        <div className={styles.footer} style={{ marginTop: 8 }}>
          <span className="link" onClick={() => dispatch({ type: 'SET_VIEW', payload: 'landing' })}>
            ← Volver al inicio
          </span>
        </div>
      </div>
    </div>
  );
}
