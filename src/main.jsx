import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/noto-sans-armenian/wght.css';
import '@fontsource-variable/noto-serif-armenian/wdth.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';
import './styles/puzzle.css';
import { App } from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
