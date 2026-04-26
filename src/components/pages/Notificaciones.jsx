import { useApp } from '../../context/AppContext';
import styles from './Notificaciones.module.css';

export default function Notificaciones() {
  const { state, dispatch, unreadCount } = useApp();

  function markRead(id) {
    dispatch({ type: 'MARK_READ', payload: id });
  }

  function markAll() {
    dispatch({ type: 'MARK_ALL_READ' });
    dispatch({ type: 'SHOW_TOAST', payload: { msg: '✓ Todas las notificaciones marcadas como leídas', type: 'success' } });
  }

  return (
    <div>
      <div className={styles.toolbar}>
        <div className={styles.countLabel}>
          <strong>{unreadCount}</strong> sin leer
        </div>
        {unreadCount > 0 && (
          <button className="btn-ghost" onClick={markAll}>
            ✓ Marcar todo como leído
          </button>
        )}
      </div>

      <div className={styles.list}>
        {state.notifications.map(n => (
          <div
            key={n.id}
            className={`${styles.item} ${n.unread ? styles.unread : ''}`}
            onClick={() => markRead(n.id)}
          >
            <div className={styles.iconWrap}>{n.icon}</div>
            <div className={styles.content}>
              <div className={styles.title}>{n.title}</div>
              <div className={styles.body}>{n.body}</div>
              <div className={styles.time}>{n.time}</div>
            </div>
            {n.unread && <div className={styles.newLabel}>Nueva</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
