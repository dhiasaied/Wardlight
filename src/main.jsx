import { createRoot } from 'react-dom/client';
import '@fontsource-variable/familjen-grotesk/index.css';
import '@fontsource-variable/atkinson-hyperlegible-next/index.css';
import '@fontsource-variable/noto-sans-arabic/index.css';
import './styles/main.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(<App />);

// The published site keeps a copy of itself, so that it opens without internet.
if (import.meta.env.PROD && 'serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
