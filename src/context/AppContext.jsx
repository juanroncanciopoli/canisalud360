import { createContext, useContext, useReducer, useEffect } from 'react';
import { INITIAL_NOTIFICATIONS } from '../data/notifData';

const initialState = {
  view: 'landing',      // 'landing' | 'login' | 'app'
  page: 'dashboard',    // 'dashboard' | 'agenda' | 'historial' | 'servicios' | 'notificaciones'
  user: null,           // { name, profile: 'owner' | 'vet' }
  darkMode: localStorage.getItem('darkMode') === 'true',
  notifications: INITIAL_NOTIFICATIONS,
  pets: [
    { id: 1, name: 'Max',  breed: 'Golden Retriever', age: '3 años', icon: '🐕', status: 'ok' },
    { id: 2, name: 'Luna', breed: 'Poodle',           age: '1 año',  icon: '🐩', status: 'warn' },
  ],
  modal: null,          // null | 'nueva-cita' | 'add-pet'
  toast: null,          // null | { msg, type }
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_VIEW':      return { ...state, view: action.payload };
    case 'SET_PAGE':      return { ...state, page: action.payload };
    case 'LOGIN':         return { ...state, view: 'app', user: action.payload };
    case 'LOGOUT':        return { ...state, view: 'landing', user: null, page: 'dashboard' };
    case 'TOGGLE_DARK':   return { ...state, darkMode: !state.darkMode };
    case 'OPEN_MODAL':    return { ...state, modal: action.payload };
    case 'CLOSE_MODAL':   return { ...state, modal: null };
    case 'SHOW_TOAST':    return { ...state, toast: action.payload };
    case 'HIDE_TOAST':    return { ...state, toast: null };
    case 'MARK_READ':
      return {
        ...state,
        notifications: state.notifications.map(n =>
          n.id === action.payload ? { ...n, unread: false } : n
        ),
      };
    case 'MARK_ALL_READ':
      return { ...state, notifications: state.notifications.map(n => ({ ...n, unread: false })) };
    case 'ADD_PET':
      return { ...state, pets: [...state.pets, { ...action.payload, id: Date.now() }] };
    default:
      return state;
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    document.body.classList.toggle('dark-mode', state.darkMode);
    localStorage.setItem('darkMode', state.darkMode);
  }, [state.darkMode]);

  const unreadCount = state.notifications.filter(n => n.unread).length;

  return (
    <AppContext.Provider value={{ state, dispatch, unreadCount }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
