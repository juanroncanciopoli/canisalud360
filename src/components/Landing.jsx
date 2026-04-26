import { useApp } from '../context/AppContext';
import styles from './Landing.module.css';

const SERVICES = [
  { icon: '💉', name: 'Salud',      desc: 'Vacunas, esterilización, laboratorios y cirugías' },
  { icon: '✂️', name: 'Estética',   desc: 'Peluquería, corte de uñas y limpieza bucal' },
  { icon: '🥗', name: 'Nutrición',  desc: 'Asesorías y talleres especializados' },
  { icon: '🏠', name: 'Guardería',  desc: 'Hotel y guardería con atención personalizada' },
  { icon: '🌿', name: 'Funerarios', desc: 'Servicios de inhumación y entrega de cenizas' },
];

const STATS = [
  { num: '1,200+', label: 'Veterinarios' },
  { num: '50K+',   label: 'Mascotas'     },
  { num: '98%',    label: 'Satisfacción' },
  { num: '24/7',   label: 'Disponibilidad' },
];

export default function Landing() {
  const { dispatch } = useApp();
  const goLogin = () => dispatch({ type: 'SET_VIEW', payload: 'login' });

  return (
    <div className={styles.landing}>
      <div className={styles.bg} />
      <div className={styles.dots} />
      <div className={styles.paws} aria-hidden>
        {[...Array(6)].map((_, i) => <span key={i} className={styles.paw}>🐾</span>)}
      </div>

      {/* NAV */}
      <nav className={styles.nav}>
        <div className="logo">
          <div className="logo-icon">🐾</div>
          Cani<span>Salud</span> 360
        </div>
        <div style={{ display: 'flex', gap: 14 }}>
          <button className="btn btn-secondary" onClick={goLogin}>Iniciar sesión</button>
          <button className="btn btn-primary"   onClick={goLogin}>Registrarse</button>
        </div>
      </nav>

      {/* HERO */}
      <div className={styles.hero}>
        <div className={styles.badge}>🐶 Plataforma de atención canina integral</div>
        <h1 className={styles.title}>
          El cuidado que tu<br />
          <span className={styles.highlight}>peludo merece</span>
        </h1>
        <p className={styles.sub}>
          Conectamos dueños de mascotas con veterinarios y especialistas en Bogotá.
          Agenda, historial clínico, pagos y mucho más, en un solo lugar.
        </p>
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
          <button className="btn btn-primary"   onClick={goLogin}>🐾 Comenzar ahora</button>
          <button className="btn btn-secondary" onClick={goLogin}>Ver servicios</button>
        </div>
      </div>

      {/* STATS BAR */}
      <div className={styles.statsWrap}>
        <div className={styles.statsBar}>
          {STATS.map(s => (
            <div key={s.label} className={styles.stat}>
              <div className={styles.statNum}>{s.num}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* SERVICE CARDS */}
      <div className={styles.serviceGrid}>
        {SERVICES.map(s => (
          <div key={s.name} className={styles.serviceCard} onClick={goLogin}>
            <div className={styles.serviceIcon}>{s.icon}</div>
            <div className={styles.serviceName}>{s.name}</div>
            <div className={styles.serviceDesc}>{s.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
