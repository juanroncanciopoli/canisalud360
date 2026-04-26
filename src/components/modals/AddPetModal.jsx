import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import styles from './AddPetModal.module.css';

const ICONS = ['🐕', '🐩', '🦮', '🐶'];

export default function AddPetModal() {
  const { dispatch } = useApp();
  const [name,  setName]  = useState('');
  const [breed, setBreed] = useState('');
  const [age,   setAge]   = useState('');
  const [icon,  setIcon]  = useState('🐕');

  function close() { dispatch({ type: 'CLOSE_MODAL' }); }

  function submit() {
    if (!name.trim()) {
      dispatch({ type: 'SHOW_TOAST', payload: { msg: '⚠️ Ingresa el nombre de tu mascota', type: 'error' } });
      return;
    }
    dispatch({ type: 'ADD_PET', payload: { name: name.trim(), breed: breed || 'Sin raza', age, icon, status: 'warn' } });
    dispatch({ type: 'SHOW_TOAST', payload: { msg: `🐾 ${name.trim()} fue registrado exitosamente`, type: 'success' } });
    close();
  }

  return (
    <div className="modal-overlay open" onClick={e => e.target === e.currentTarget && close()}>
      <div className="modal" style={{ maxWidth: 400 }}>
        <button className="modal-close" onClick={close}>✕</button>
        <div className="modal-title">Añadir mascota</div>
        <div className="modal-sub">Registra un nuevo integrante de la familia</div>

        <div className="form-group">
          <label className="form-label">Nombre</label>
          <input className="form-input" type="text" placeholder="Ej: Rocky"
            value={name} onChange={e => setName(e.target.value)} />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Raza</label>
            <input className="form-input" type="text" placeholder="Labrador"
              value={breed} onChange={e => setBreed(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Edad</label>
            <input className="form-input" type="text" placeholder="2 años"
              value={age} onChange={e => setAge(e.target.value)} />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Ícono</label>
          <div className={styles.iconPicker}>
            {ICONS.map(ic => (
              <div
                key={ic}
                className={`${styles.iconOpt} ${icon === ic ? styles.selected : ''}`}
                onClick={() => setIcon(ic)}
              >
                {ic}
              </div>
            ))}
          </div>
        </div>

        <button className="btn btn-primary btn-full" style={{ marginTop: 6 }} onClick={submit}>
          Registrar mascota
        </button>
      </div>
    </div>
  );
}
