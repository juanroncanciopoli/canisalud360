export const WEEK_DAYS = [
  { name: 'Lun', num: 14, today: false },
  { name: 'Mar', num: 15, today: false },
  { name: 'Mié', num: 16, today: false },
  { name: 'Jue', num: 17, today: false },
  { name: 'Vie', num: 18, today: true  },
  { name: 'Sáb', num: 19, today: false },
  { name: 'Dom', num: 21, today: false },
];

// status: 'teal' = Confirmada | 'amber' = Pendiente | 'coral' = Urgente
export const AGENDA_DAYS = {
  0: {
    label: 'Lunes 14 de Abril', count: '1 cita',
    slots: [{ time: '10:00', available: true }],
  },
  1: {
    label: 'Martes 15 de Abril', count: '2 citas',
    slots: [
      { time: '09:00', title: 'Max — Hemograma', sub: 'Dra. Laura Vargas · Lab Central · 20 min', status: 'teal' },
      { time: '14:00', available: true },
    ],
  },
  2: { label: 'Miércoles 16 de Abril', count: '0 citas', slots: [] },
  3: {
    label: 'Jueves 17 de Abril', count: '1 cita',
    slots: [{ time: '11:00', available: true }],
  },
  4: {
    label: 'Viernes 18 de Abril', count: '1 cita',
    slots: [
      { time: '15:30', title: 'Luna — Consulta nutricional', sub: 'Nutricionista · Virtual · 45 min', status: 'amber' },
    ],
  },
  5: { label: 'Sábado 19 de Abril', count: '0 citas', slots: [] },
  6: {
    label: 'Lunes 21 de Abril', count: '3 citas',
    slots: [
      { time: '09:00', title: 'Max — Vacuna antirrábica',   sub: 'Dr. Andrés Pérez · Clínica VetBogotá · 30 min', status: 'teal'  },
      { time: '11:30', title: 'Luna — Peluquería completa', sub: 'Dra. Sandra Gómez · PetSpa Norte · 60 min',     status: 'amber' },
      { time: '14:00', available: true },
      { time: '15:30', available: true },
      { time: '17:00', title: 'Max — Control post-cirugía', sub: 'Dr. Andrés Pérez · Clínica VetBogotá · 20 min', status: 'coral' },
    ],
  },
};
