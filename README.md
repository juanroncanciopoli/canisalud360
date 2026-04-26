# CaniSalud360

Plataforma integral de gestión de salud y servicios para mascotas caninas. Conecta dueños de perros con veterinarios, especialistas y servicios relacionados en un solo lugar.

---

## Descripción

CaniSalud360 es una SPA (Single Page Application) construida con React + Vite que permite:

- Agendar y gestionar citas veterinarias
- Consultar y registrar historiales clínicos por mascota
- Explorar un catálogo de servicios (salud preventiva, estética, nutrición, guardería, servicios funerarios)
- Gestionar múltiples mascotas por cuenta
- Recibir notificaciones y recordatorios
- Ver un dashboard con estadísticas de salud

Soporta dos perfiles de usuario:
- **Dueño de canino (owner):** Gestiona sus mascotas y agenda citas
- **Veterinario / Zootecnista (vet):** Atiende clientes y registra historiales

> La aplicación corre completamente con datos mock — no requiere backend.

---

## Tecnologías

| Tecnología | Versión |
|---|---|
| React | 18.3.1 |
| Vite | 5.4.10 |
| CSS Modules | — |
| JavaScript (JSX) | ES2022 |

Sin librerías externas de UI. Estilos propios con CSS Modules y variables CSS globales.

---

## Requisitos

- Node.js 16 o superior
- npm 8 o superior

---

## Instalación y uso

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev
```

La app estará disponible en `http://localhost:5173`.

### Otros comandos

```bash
# Build para producción
npm run build

# Previsualizar el build localmente
npm run preview
```

---

## Usuarios de prueba

La autenticación es simulada. Puedes ingresar con cualquiera de estas cuentas:

| Email | Contraseña | Perfil |
|---|---|---|
| `carlos@demo.co` | `demo123` | Dueño |
| `maria@demo.co` | `demo123` | Dueño |
| `dr.perez@demo.co` | `demo123` | Veterinario |
| `sandra@demo.co` | `demo123` | Veterinario |

También puedes ingresar con cualquier email y contraseña — el sistema creará una sesión usando el email como nombre de usuario.

---

## Estructura del proyecto

```
src/
├── main.jsx                  # Punto de entrada
├── App.jsx                   # Router principal (basado en estado)
├── styles/
│   └── global.css            # Variables CSS y clases utilitarias globales
├── context/
│   └── AppContext.jsx         # Estado global (useReducer + Context)
├── components/
│   ├── Landing.jsx            # Página de inicio / marketing
│   ├── Login.jsx              # Página de autenticación
│   ├── AppShell.jsx           # Layout principal de la app
│   ├── Sidebar.jsx            # Navegación lateral (desktop)
│   ├── Topbar.jsx             # Barra superior
│   ├── MobileNav.jsx          # Navegación inferior (móvil)
│   ├── pages/
│   │   ├── Dashboard.jsx      # Panel principal con estadísticas
│   │   ├── Agenda.jsx         # Calendario semanal y gestión de citas
│   │   ├── Historial.jsx      # Registros clínicos por mascota
│   │   ├── Servicios.jsx      # Catálogo de servicios con búsqueda
│   │   └── Notificaciones.jsx # Centro de notificaciones
│   ├── modals/
│   │   ├── NuevaCitaModal.jsx # Modal para agendar cita
│   │   └── AddPetModal.jsx    # Modal para registrar mascota
│   └── ui/
│       └── Toast.jsx          # Notificaciones flotantes
└── data/
    ├── agendaData.js          # Datos de agenda
    ├── servicesData.js        # Catálogo de servicios
    ├── notifData.js           # Notificaciones de ejemplo
    └── testUsers.js           # Usuarios de prueba
```

---

## Estado global

El estado se maneja con `useReducer` + `Context` en [AppContext.jsx](src/context/AppContext.jsx). Accesible desde cualquier componente con el hook `useApp()`.

**Acciones disponibles:**

| Acción | Descripción |
|---|---|
| `SET_VIEW` | Cambiar entre `landing`, `login`, `app` |
| `SET_PAGE` | Navegar entre páginas dentro de la app |
| `LOGIN` / `LOGOUT` | Autenticación |
| `TOGGLE_DARK` | Alternar dark mode (persiste en localStorage) |
| `OPEN_MODAL` / `CLOSE_MODAL` | Control de modales |
| `SHOW_TOAST` / `HIDE_TOAST` | Notificaciones flotantes |
| `MARK_READ` / `MARK_ALL_READ` | Marcar notificaciones |
| `ADD_PET` | Registrar nueva mascota |

---

## Diseño y responsividad

- **Desktop (1024px+):** Sidebar fijo de 240px + contenido principal
- **Móvil (< 768px):** Layout full-width con navegación inferior

**Paleta de colores principal:**

| Token | Color |
|---|---|
| `--primary` | Teal `#00B4A0` |
| `--secondary` | Amber `#F5A623` |
| `--error` | Coral `#F05A5A` |
| `--bg-dark` | Navy `#1A2B3C` |
| `--bg-light` | Mist `#F4F7F9` |

---

## Próximos pasos sugeridos

- Integración con backend (API REST o GraphQL)
- Autenticación real (JWT / OAuth)
- Persistencia de datos (base de datos)
- Notificaciones push
- Módulo de pagos en línea
