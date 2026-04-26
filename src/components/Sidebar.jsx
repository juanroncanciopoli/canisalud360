import { useApp } from '../context/AppContext';
import styles from './Sidebar.module.css';

const NAV_ITEMS = [
  { section: 'Principal', items: [
    { id: 'dashboard',      icon: '📊', label: 'Dashboard' },
    { id: 'agenda',         icon: '📅', label: 'Agenda' },
    { id: 'historial',      icon: '📋', label: 'Historial Clínico' },
  ]},
  { section: 'Servicios', items: [
    { id: 'servicios',      icon: '🛎️', label: 'Catálogo de Servicios' },
  ]},
  { section: 'Cuenta', items: [
    { id: 'notificaciones', icon: '🔔', label: 'Notificaciones', badge: true },
  ]},
];

export default function Sidebar() {
  const { state, dispatch, unreadCount } = useApp();
  const { user, page } = state;

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className="logo">
          <div className="logo-icon">🐾</div>
          Cani<span>Salud</span> 360
        </div>
      </div>

      <div className={styles.user}>
        <div className={styles.avatar}>
          {user?.profile === 'vet' ? '🩺' : '🐕'}
        </div>
        <div className={styles.userName}>{user?.name ?? 'Usuario'}</div>
        <div className={styles.userRole}>
          {user?.profile === 'vet' ? 'Veterinario / Zootecnista' : 'Dueño de canino'}
        </div>
      </div>

      <nav className={styles.nav}>
        {NAV_ITEMS.map(group => (
          <div key={group.section}>
            <div className={styles.sectionLabel}>{group.section}</div>
            {group.items.map(item => (
              <div
                key={item.id}
                className={`${styles.navItem} ${page === item.id ? styles.active : ''}`}
                onClick={() => dispatch({ type: 'SET_PAGE', payload: item.id })}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                {item.label}
                {item.badge && unreadCount > 0 && (
                  <span className={styles.badge}>{unreadCount}</span>
                )}
              </div>
            ))}
          </div>
        ))}
      </nav>

      <div className={styles.bottom}>
        <div
          className={styles.navItem}
          style={{ color: 'rgba(255,255,255,0.4)' }}
          onClick={() => dispatch({ type: 'LOGOUT' })}
        >
          <span className={styles.navIcon}>🚪</span> Cerrar sesión
        </div>
      </div>
    </aside>
  );
}
