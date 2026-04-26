import { AppProvider, useApp } from './context/AppContext';
import Landing  from './components/Landing';
import Login    from './components/Login';
import AppShell from './components/AppShell';

function Router() {
  const { state } = useApp();
  if (state.view === 'login') return <Login />;
  if (state.view === 'app')   return <AppShell />;
  return <Landing />;
}

export default function App() {
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  );
}
