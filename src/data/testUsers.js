/**
 * USUARIOS DE PRUEBA
 *
 * Dueño de canino
 *   Email:      carlos@demo.co
 *   Contraseña: demo123
 *
 * Veterinario
 *   Email:      dr.perez@demo.co
 *   Contraseña: demo123
 *
 * También puedes ingresar con CUALQUIER email/contraseña —
 * el nombre se deriva del email (parte antes del @).
 */

export const TEST_USERS = [
  {
    email: 'carlos@demo.co',
    password: 'demo123',
    profile: 'owner',
    name: 'Carlos Rodríguez',
  },
  {
    email: 'dr.perez@demo.co',
    password: 'demo123',
    profile: 'vet',
    name: 'Dr. Andrés Pérez',
  },
  {
    email: 'sandra@demo.co',
    password: 'demo123',
    profile: 'vet',
    name: 'Dra. Sandra Gómez',
  },
  {
    email: 'maria@demo.co',
    password: 'demo123',
    profile: 'owner',
    name: 'María López',
  },
];

export function resolveUser(email, profile) {
  const found = TEST_USERS.find(u => u.email === email.toLowerCase());
  if (found) return { name: found.name, profile: found.profile };

  // Fallback: derive name from email
  const raw = email.split('@')[0] || 'Usuario';
  const name = raw.charAt(0).toUpperCase() + raw.slice(1).replace(/[._-]/g, ' ');
  const displayName = profile === 'vet' ? 'Dr. ' + name : name;
  return { name: displayName, profile };
}
