import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {ErrorBoundary} from './components/ErrorBoundary';
import {registerServiceWorkerWithAutoUpdate} from './utils/pwaUpdate';
import './index.css';

registerServiceWorkerWithAutoUpdate();

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
