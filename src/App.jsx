import { useEffect } from 'react';
import AppRoutes from './routes/AppRoutes';
import { apiBaseURL } from './services/api';
import { startKeepAlive } from './services/keepAlive';

export default function App() {
  useEffect(() => {
    const stop = startKeepAlive(apiBaseURL);
    return stop;
  }, []);

  return <AppRoutes />;
}
