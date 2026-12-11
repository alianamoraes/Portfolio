import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export function useContactNavigation() {
  const location = useLocation();
  const navigate = useNavigate();

  return useCallback(() => {
    if (location.pathname === '/') {
      document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    navigate('/', {
      state: { scrollTo: 'contato' },
    });
  }, [location.pathname, navigate]);
}
