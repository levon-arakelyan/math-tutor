import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App.jsx';

/** A page as HTML. vite.config.js puts it in the files when the site is built. */
export const render = (page) =>
  renderToString(
    <StrictMode>
      <App page={page} />
    </StrictMode>,
  );
