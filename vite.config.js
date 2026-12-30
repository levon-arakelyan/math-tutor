import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/** The site has its own domain, so it is at the root of the address. */
export default defineConfig({ plugins: [react()] });
