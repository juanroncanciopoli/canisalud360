import { useApp } from '../context/AppContext';
import styles from './MobileNav.module.css';

const ITEMS = [
  { id: 'dashboard', icon: '📊', label: 'Inicio'   },
  { id: 'agenda',    icon: '📅', label: 'Agenda'   },
  { id: null,        icon: '＋', label: 'Nueva',    action: 'modal' },
  { id: 'historial', icon: '📋', label: 'Historial' },
  { id: 'notificaciones', icon: '🔔', label: 'Avisos', badge: true },
];

export default function MobileNav() {
  const { state, dispatch, unreadCount } = useApp();

  function handleTap(item) {
    if (item.action === 'modal') {
      dispatch({ type: 'OPEN_MODAL', payload: 'nueva-cita' });
    } else {
      dispatch({ type: 'SET_PAGE', payload: item.id });
    }
  }

  return (
    <nav className={styles.nav}>
      {ITEMS.map(item => (
        <div
          key={item.label}
          className={`${styles.item} ${state.page === item.id ? styles.active : ''}`}
          onClick={() => handleTap(item)}
        >
          <span className={`${styles.icon} ${item.action === 'modal' ? styles.addBtn : ''}`}>
            {item.icon}
            {item.badge && unreadCount > 0 && <span className={styles.badge} />}
          </span>
          <span>{item.label}</span>
        </div>
      ))}
    </nav>
  );
}
