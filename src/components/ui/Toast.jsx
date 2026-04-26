import { useEffect } from 'react';
import { useApp } from '../../context/AppContext';

export default function Toast() {
  const { state, dispatch } = useApp();
  const toast = state.toast;

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => dispatch({ type: 'HIDE_TOAST' }), 3500);
    return () => clearTimeout(t);
  }, [toast, dispatch]);

  if (!toast) return null;

  return (
    <div className={`toast show toast-${toast.type ?? 'success'}`}>
      {toast.msg}
    </div>
  );
}
