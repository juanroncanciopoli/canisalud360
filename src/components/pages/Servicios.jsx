import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SERVICES } from '../../data/servicesData';
import styles from './Servicios.module.css';

export default function Servicios() {
  const { dispatch } = useApp();
  const [query, setQuery] = useState('');

  const filtered = SERVICES.filter(s =>
    !query || s.keywords.includes(query.toLowerCase()) || s.name.toLowerCase().includes(query.toLowerCase())
  );

  function openModal() { dispatch({ type: 'OPEN_MODAL', payload: 'nueva-cita' }); }
  function showInfo()  { dispatch({ type: 'SHOW_TOAST', payload: { msg: '📩 Te contactaremos pronto', type: 'success' } }); }

  return (
    <div>
      {/* Search */}
      <div className={styles.searchWrap}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          className={styles.searchInput}
          type="text"
          placeholder="Buscar servicio (ej: vacuna, peluquería, guardería…)"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <div className={styles.noResults}>
          <div className={styles.noResultsIcon}>🔍</div>
          <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>Sin resultados</div>
          <div style={{ fontSize: 14 }}>Intenta con otro término de búsqueda</div>
        </div>
      ) : (
        <div className={styles.grid}>
          {filtered.map(s => (
            <div key={s.id} className={styles.card}>
              <div className={styles.icon}>{s.icon}</div>
              <div className={styles.name}>{s.name}</div>
              <div className={styles.desc}>{s.desc}</div>
              <div className={styles.tags}>
                {s.tags.map(t => <span key={t} className={styles.srvTag}>{t}</span>)}
              </div>
              <div className={styles.price}>{s.price}</div>
              {s.ctaStyle === 'primary'
                ? <button className="btn btn-primary" style={{ marginTop: 14, width: '100%', justifyContent: 'center' }} onClick={openModal}>{s.cta}</button>
                : <button className="btn btn-outline" style={{ marginTop: 14, width: '100%', justifyContent: 'center' }} onClick={showInfo}>{s.cta}</button>
              }
            </div>
          ))}

          {/* Coming soon */}
          <div className={styles.cardDashed}>
            <div className={styles.icon} style={{ opacity: 0.4 }}>➕</div>
            <div className={styles.name} style={{ opacity: 0.5 }}>Más servicios próximamente</div>
            <div className={styles.desc} style={{ opacity: 0.5 }}>Estamos trabajando para traerte más opciones.</div>
          </div>
        </div>
      )}
    </div>
  );
}
