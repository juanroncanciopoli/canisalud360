import { useApp } from '../context/AppContext';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import MobileNav from './MobileNav';
import Dashboard from './pages/Dashboard';
import Agenda from './pages/Agenda';
import Historial from './pages/Historial';
import Servicios from './pages/Servicios';
import Notificaciones from './pages/Notificaciones';
import NuevaCitaModal from './modals/NuevaCitaModal';
import AddPetModal from './modals/AddPetModal';
import Toast from './ui/Toast';
import styles from './AppShell.module.css';

const PAGES = {
  dashboard:      Dashboard,
  agenda:         Agenda,
  historial:      Historial,
  servicios:      Servicios,
  notificaciones: Notificaciones,
};

export default function AppShell() {
  const { state } = useApp();
  const PageComponent = PAGES[state.page] ?? Dashboard;

  return (
    <div className={styles.shell}>
      <Sidebar />

      <div className={styles.main}>
        <Topbar />
        <div className={styles.pageWrap}>
          <PageComponent />
        </div>
      </div>

      <MobileNav />

      {state.modal === 'nueva-cita' && <NuevaCitaModal />}
      {state.modal === 'add-pet'    && <AddPetModal />}
      <Toast />
    </div>
  );
}
