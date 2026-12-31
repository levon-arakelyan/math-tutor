import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import '@fontsource-variable/noto-sans-armenian/wght.css';
import '@fontsource-variable/noto-serif-armenian/wdth.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';
import './styles/puzzle.css';
import './styles/motion.css';
import { App } from './App.jsx';

/** The styles of the icons are in our CSS, so that the icons have the right size before the script starts. */
config.autoAddCss = false;

const root = document.getElementById('root');
const page = (
  <StrictMode>
    <App />
  </StrictMode>
);

/** The built page already has its HTML: see vite.config.js. In development it is empty. */
if (root.firstElementChild) hydrateRoot(root, page);
else createRoot(root).render(page);
