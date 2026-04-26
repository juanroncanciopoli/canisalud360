import { useApp } from '../context/AppContext';
import styles from './Topbar.module.css';

const PAGE_TITLES = {
  dashboard:      'Dashboard',
  agenda:         'Agenda',
  historial:      'Historial Clínico',
  servicios:      'Catálogo de Servicios',
  notificaciones: 'Notificaciones',
};

export default function Topbar() {
  const { state, dispatch, unreadCount } = useApp();

  return (
    <div className={styles.topbar}>
      <div className={styles.title}>{PAGE_TITLES[state.page] ?? ''}</div>

      <div className={styles.right}>
        <button
          className="icon-btn"
          title={state.darkMode ? 'Modo claro' : 'Modo oscuro'}
          onClick={() => dispatch({ type: 'TOGGLE_DARK' })}
        >
          {state.darkMode ? '☀️' : '🌙'}
        </button>

        <button
          className="icon-btn"
          onClick={() => dispatch({ type: 'SET_PAGE', payload: 'notificaciones' })}
        >
          🔔
          {unreadCount > 0 && <span className={styles.dot} />}
        </button>

        <button
          className="btn btn-primary"
          style={{ padding: '10px 18px', fontSize: 14 }}
          onClick={() => dispatch({ type: 'OPEN_MODAL', payload: 'nueva-cita' })}
        >
          + Nueva Cita
        </button>
      </div>
    </div>
  );
}
