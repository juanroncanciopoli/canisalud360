import { useApp } from '../../context/AppContext';

export default function NuevaCitaModal() {
  const { state, dispatch } = useApp();

  function close() { dispatch({ type: 'CLOSE_MODAL' }); }

  function submit() {
    close();
    dispatch({ type: 'SHOW_TOAST', payload: { msg: '✅ ¡Cita agendada exitosamente!', type: 'success' } });
  }

  return (
    <div className="modal-overlay open" onClick={e => e.target === e.currentTarget && close()}>
      <div className="modal">
        <button className="modal-close" onClick={close}>✕</button>
        <div className="modal-title">Nueva Cita</div>
        <div className="modal-sub">Completa los datos para agendar</div>

        <div className="steps">
          <div className="step done" />
          <div className="step active" />
          <div className="step" />
        </div>

        <div className="form-group">
          <label className="form-label">Mascota</label>
          <select className="select-input">
            {state.pets.map(p => (
              <option key={p.id}>{p.name} — {p.breed}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Tipo de servicio</label>
          <select className="select-input">
            <option>Salud Preventiva</option>
            <option>Estética &amp; Relajación</option>
            <option>Nutrición</option>
            <option>Guardería</option>
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Fecha</label>
            <input className="form-input" type="date" defaultValue="2026-04-22" />
          </div>
          <div className="form-group">
            <label className="form-label">Hora</label>
            <select className="select-input">
              <option>09:00 AM</option>
              <option>10:00 AM</option>
              <option>11:00 AM</option>
              <option>02:00 PM</option>
              <option>03:00 PM</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Veterinario / Especialista</label>
          <select className="select-input">
            <option>Dr. Andrés Pérez — Clínica VetBogotá</option>
            <option>Dra. Sandra Gómez — PetSpa Norte</option>
            <option>Dra. Laura Vargas — Centro Veterinario</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Notas adicionales (opcional)</label>
          <input className="form-input" type="text" placeholder="Ej: Max tiene alergia al polvo…" />
        </div>

        <button className="btn btn-primary btn-full" onClick={submit}>
          Confirmar cita →
        </button>
      </div>
    </div>
  );
}
