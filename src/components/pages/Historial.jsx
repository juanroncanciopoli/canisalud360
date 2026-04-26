import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import styles from './Historial.module.css';

const PET_DATA = {
  max:  { raza: 'Golden Retriever', edad: '3 años', peso: '28 kg', visita: '15 Abr 2026' },
  luna: { raza: 'Poodle',           edad: '1 año',  peso: '6 kg',  visita: '10 Mar 2026' },
};

const RECORDS = [
  {
    icon: '💉', title: 'Vacuna antirrábica anual',
    date: '15 de abril de 2026 · Dr. Andrés Pérez',
    tag: { cls: 'tag-green', label: '✓ Completado' },
    details: [
      { label: 'Vacuna',  val: 'Rabia (Nobivac Rabies)' },
      { label: 'Dosis',   val: '1 ml subcutánea'       },
      { label: 'Próxima', val: '15 Abr 2027'           },
    ],
    notes: 'Paciente en buen estado general. Sin reacciones adversas. Se recomienda monitorear 24h post-vacuna y regresar en caso de inflamación.',
  },
  {
    icon: '🔬', title: 'Examen de laboratorio — Hemograma completo',
    date: '02 de marzo de 2026 · Dra. Laura Vargas',
    tag: { cls: 'tag-teal', label: 'Normal' },
    details: [
      { label: 'Leucocitos',  val: '8.5 K/μL'   },
      { label: 'Eritrocitos', val: '6.2 M/μL'   },
      { label: 'Hemoglobina', val: '14.8 g/dL'  },
    ],
    notes: 'Hemograma dentro de rangos normales para la especie y edad. No se identifican hallazgos patológicos. Se sugiere repetir en 6 meses como control preventivo.',
  },
  {
    icon: '🏥', title: 'Esterilización (ovariohisterectomía)',
    date: '10 de enero de 2026 · Dr. Camilo Torres',
    tag: { cls: 'tag-green', label: '✓ Completado' },
    details: [
      { label: 'Procedimiento', val: 'OVH laparoscópica'      },
      { label: 'Anestesia',     val: 'General inhalatoria'    },
      { label: 'Duración',      val: '45 min'                 },
    ],
    notes: 'Cirugía sin complicaciones. Alta médica al día siguiente. Se realizó control post-operatorio satisfactorio el 17 de enero. Sutura reabsorbible.',
  },
  {
    icon: '💊', title: 'Desparasitación interna y externa',
    date: '05 de diciembre de 2025 · Dr. Andrés Pérez',
    tag: { cls: 'tag-green', label: '✓ Completado' },
    details: [
      { label: 'Producto interno', val: 'Drontal Plus'   },
      { label: 'Producto externo', val: 'Bravecto (pipeta)' },
      { label: 'Próxima dosis',   val: 'Jun 2026'        },
    ],
    notes: 'Aplicación sin complicaciones. Peso del paciente: 26.5 kg. Mantener alejado del agua 48h post-aplicación.',
  },
];

function RecordItem({ record }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={styles.recordItem}>
      <div className={`${styles.recordHeader} ${open ? styles.open : ''}`} onClick={() => setOpen(o => !o)}>
        <div className={styles.recordLeft}>
          <div className={styles.recordIcon}>{record.icon}</div>
          <div>
            <div className={styles.recordTitle}>{record.title}</div>
            <div className={styles.recordDate}>{record.date}</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className={`tag ${record.tag.cls}`}>{record.tag.label}</span>
          <span className={styles.chevron}>▼</span>
        </div>
      </div>
      {open && (
        <div className={styles.recordBody}>
          <div className={styles.recordDetail}>
            {record.details.map(d => (
              <div key={d.label} className={styles.detailItem}>
                <div className={styles.detailLabel}>{d.label}</div>
                <div className={styles.detailVal}>{d.val}</div>
              </div>
            ))}
          </div>
          <div className={styles.recordNotes}>{record.notes}</div>
        </div>
      )}
    </div>
  );
}

export default function Historial() {
  const { dispatch } = useApp();
  const [selectedPet, setSelectedPet] = useState('max');
  const petInfo = PET_DATA[selectedPet];

  return (
    <div>
      {/* Pet selector + export */}
      <div className={styles.topRow}>
        <div className={styles.petSelector}>
          {[
            { id: 'max',  icon: '🐕', name: 'Max',  sub: 'Golden · 3 años', gradient: 'linear-gradient(135deg,#00B4A0,#008C7C)' },
            { id: 'luna', icon: '🐩', name: 'Luna', sub: 'Poodle · 1 año',  gradient: 'linear-gradient(135deg,#F5A623,#e09000)' },
          ].map(p => (
            <div
              key={p.id}
              className={`${styles.petChip} ${selectedPet === p.id ? styles.petChipActive : ''}`}
              onClick={() => setSelectedPet(p.id)}
            >
              <div className={styles.chipAvatar} style={{ background: p.gradient }}>{p.icon}</div>
              <div>
                <div className={styles.chipName}>{p.name}</div>
                <div className={styles.chipSub}>{p.sub}</div>
              </div>
            </div>
          ))}
        </div>
        <button
          className="btn btn-primary"
          style={{ padding: '10px 18px', fontSize: 14 }}
          onClick={() => dispatch({ type: 'SHOW_TOAST', payload: { msg: '⬇ Historial exportado en PDF', type: 'success' } })}
        >
          ⬇ Exportar PDF
        </button>
      </div>

      {/* Pet info card */}
      <div className={styles.infoCard}>
        {[
          { label: 'Raza',         val: petInfo.raza   },
          { label: 'Edad',         val: petInfo.edad   },
          { label: 'Peso',         val: petInfo.peso   },
          { label: 'Última visita',val: petInfo.visita },
        ].map(i => (
          <div key={i.label}>
            <div className={styles.infoLabel}>{i.label}</div>
            <div className={styles.infoVal}>{i.val}</div>
          </div>
        ))}
      </div>

      {/* Records */}
      <div className={styles.recordList}>
        {RECORDS.map((r, i) => <RecordItem key={i} record={r} />)}
      </div>
    </div>
  );
}
