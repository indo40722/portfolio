import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './studio.css';
import './folio.css';
import './case-studies.css';
import './motion.css';
import './front.css';
import './origin.css';
import './perspective-editorial.css';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element #root was not found.');
createRoot(rootElement).render(<StrictMode><App /></StrictMode>);
