import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { WEEK_DAYS, AGENDA_DAYS } from '../../data/agendaData';
import styles from './Agenda.module.css';

const MONTHS = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];

export default function Agenda() {
  const { dispatch } = useApp();
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedDay, setSelectedDay] = useState(6);

  const dayData = AGENDA_DAYS[selectedDay] ?? { label: 'Sin citas', count: '0 citas', slots: [] };

  function openModal() { dispatch({ type: 'OPEN_MODAL', payload: 'nueva-cita' }); }

  const statusMap = {
    teal:  { bg: 'var(--teal-light)', bc: 'var(--teal)',  tc: 'tag-teal',  label: 'Confirmada' },
    amber: { bg: '#FEF3DC',           bc: 'var(--amber)', tc: 'tag-amber', label: 'Pendiente'  },
    coral: { bg: '#FFECEC',           bc: 'var(--coral)', tc: 'tag-coral', label: 'Urgente'    },
  };

  return (
    <div>
      {/* Calendar nav */}
      <div className={styles.calNav}>
        <button className={styles.calBtn} onClick={() => setWeekOffset(w => w - 7)}>←</button>
        <div className={styles.monthLabel}>Abril {2026 + Math.floor(weekOffset / 365)}</div>
        <button className={styles.calBtn} onClick={() => setWeekOffset(w => w + 7)}>→</button>
        <button
          className="btn btn-primary"
          style={{ marginLeft: 'auto', padding: '10px 18px', fontSize: 14 }}
          onClick={openModal}
        >
          + Nueva cita
        </button>
      </div>

      {/* Week grid */}
      <div className={styles.weekGrid}>
        {WEEK_DAYS.map((d, i) => (
          <div
            key={i}
            className={`${styles.weekDay} ${d.today ? styles.today : ''} ${selectedDay === i ? styles.selected : ''}`}
            onClick={() => setSelectedDay(i)}
          >
            <div className={styles.dayName}>{d.name}</div>
            <div className={styles.dayNum}>{d.num + weekOffset}</div>
          </div>
        ))}
      </div>

      {/* Slots */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">Citas — {dayData.label}</div>
          <span className="tag tag-teal">{dayData.count}</span>
        </div>
        <div className="card-body">
          {dayData.slots.length === 0 ? (
            <div className={styles.empty}>
              <div className={styles.emptyIcon}>📭</div>
              <div style={{ fontWeight: 600 }}>Sin citas este día</div>
              <div style={{ fontSize: 13, marginTop: 6 }}>¡Aprovecha para agendar una nueva!</div>
            </div>
          ) : (
            <div className={styles.slots}>
              {dayData.slots.map((slot, i) => {
                if (slot.available) return (
                  <div key={i} className={`${styles.slot} ${styles.available}`} onClick={openModal}>
                    <div className={styles.slotTime} style={{ color: 'var(--border)' }}>{slot.time}</div>
                    <div className={styles.divider} />
                    <div className={styles.slotInfo}>
                      <div className={styles.slotTitle} style={{ color: 'var(--slate)' }}>Disponible</div>
                      <div className={styles.slotSub}>Click para agendar</div>
                    </div>
                    <button className="btn btn-outline" style={{ padding: '6px 14px', fontSize: 12 }}
                      onClick={e => { e.stopPropagation(); openModal(); }}>
                      + Agendar
                    </button>
                  </div>
                );
                const s = statusMap[slot.status] ?? statusMap.teal;
                return (
                  <div key={i} className={`${styles.slot} ${styles.booked}`}
                    style={{ background: s.bg, borderColor: s.bc }}>
                    <div className={styles.slotTime} style={{ color: s.bc }}>{slot.time}</div>
                    <div className={styles.divider} />
                    <div className={styles.slotInfo}>
                      <div className={styles.slotTitle}>{slot.title}</div>
                      <div className={styles.slotSub}>{slot.sub}</div>
                    </div>
                    <span className={`tag ${s.tc}`}>{s.label}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
