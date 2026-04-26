import { useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import styles from './Dashboard.module.css';

const STATS = [
  { icon: '🐾', colorClass: 'iconTeal',  target: 2,  label: 'Mascotas registradas' },
  { icon: '📅', colorClass: 'iconAmber', target: 2,  label: 'Citas hoy'            },
  { icon: '📋', colorClass: 'iconBlue',  target: 8,  label: 'Registros clínicos'   },
  { icon: '✅', colorClass: 'iconGreen', target: 15, label: 'Servicios completados' },
];

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Buenos días 👋';
  if (h < 18) return 'Buenas tardes 👋';
  return 'Buenas noches 👋';
}

function AnimatedCounter({ target }) {
  const ref = useRef(null);
  useEffect(() => {
    let current = 0;
    const step = Math.ceil(target / (700 / 16));
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      if (ref.current) ref.current.textContent = current;
      if (current >= target) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [target]);
  return <span ref={ref}>0</span>;
}

export default function Dashboard() {
  const { state, dispatch } = useApp();
  const { user, pets } = state;
  const openModal = () => dispatch({ type: 'OPEN_MODAL', payload: 'nueva-cita' });

  return (
    <div>
      {/* Welcome banner */}
      <div className={styles.banner}>
        <div>
          <div className={styles.greeting}>{getGreeting()}</div>
          <div className={styles.name}>{user?.name ?? 'Usuario'}</div>
          <div className={styles.bannerSub}>Tienes 2 citas programadas para hoy</div>
        </div>
        <button
          className="btn"
          style={{ background: 'rgba(255,255,255,0.2)', color: 'white', border: '1px solid rgba(255,255,255,0.3)' }}
          onClick={openModal}
        >
          + Agendar cita
        </button>
      </div>

      {/* Stats grid */}
      <div className={styles.statsGrid}>
        {STATS.map(s => (
          <div key={s.label} className={styles.statCard}>
            <div className={`${styles.statIcon} ${styles[s.colorClass]}`}>{s.icon}</div>
            <div className={styles.statValue}><AnimatedCounter target={s.target} /></div>
            <div className={styles.statLabel}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className={styles.threeCol}>
        {/* Appointments */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Citas de hoy</div>
            <span className="tag tag-teal">22 Abr</span>
          </div>
          <div className="card-body">
            <div className={styles.apptList}>
              {[
                { time:'09:00', name:'Max — Vacuna antirrábica',  service:'Dr. Pérez · Clínica VetBogotá', status:'teal',  label:'Confirmada' },
                { time:'11:30', name:'Luna — Peluquería',         service:'Dra. Gómez · PetSpa',          status:'amber', label:'Pendiente'  },
              ].map(a => (
                <div key={a.time} className={styles.apptItem}>
                  <div className={styles.apptTime}>{a.time}</div>
                  <div className={`${styles.apptDot} ${styles[a.status + 'Dot']}`} />
                  <div className={styles.apptInfo}>
                    <div className={styles.apptName}>{a.name}</div>
                    <div className={styles.apptService}>{a.service}</div>
                  </div>
                  <span className={`tag tag-${a.status}`}>{a.label}</span>
                </div>
              ))}
              <div className={`${styles.apptItem} ${styles.dimmed}`}>
                <div className={styles.apptTime}>15:00</div>
                <div className={styles.apptDot} />
                <div className={styles.apptInfo}>
                  <div className={styles.apptName}>Slot disponible</div>
                  <div className={styles.apptService}>Agendar nueva cita</div>
                </div>
                <button className="btn btn-outline" style={{ padding: '6px 12px', fontSize: 12 }} onClick={openModal}>
                  + Agendar
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Pets */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Mis mascotas</div>
            <button
              className="btn btn-outline"
              style={{ padding: '6px 12px', fontSize: 12 }}
              onClick={() => dispatch({ type: 'OPEN_MODAL', payload: 'add-pet' })}
            >
              + Añadir
            </button>
          </div>
          <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {pets.map(pet => (
              <div
                key={pet.id}
                className={styles.petCard}
                onClick={() => dispatch({ type: 'SET_PAGE', payload: 'historial' })}
              >
                <div className={styles.petAvatar}>{pet.icon}</div>
                <div>
                  <div className={styles.petName}>{pet.name}</div>
                  <div className={styles.petBreed}>{pet.breed} · {pet.age}</div>
                  <div style={{ marginTop: 6 }}>
                    {pet.status === 'ok'
                      ? <span className="tag tag-teal" style={{ fontSize: 10 }}>Al día en vacunas</span>
                      : <span className="tag tag-amber" style={{ fontSize: 10 }}>Vacuna pendiente</span>
                    }
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
