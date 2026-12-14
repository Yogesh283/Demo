import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { setupRouteGlobal } from '@demo/demo/routes';
import App from './App';
import './styles/member-design-system.css';
import './styles/race-premium-v3.css';
import './index.css';
import './styles/trading-theme.css';

setupRouteGlobal();

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <HashRouter>
            <App />
        </HashRouter>
    </StrictMode>,
);