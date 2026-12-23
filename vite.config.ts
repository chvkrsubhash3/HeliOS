import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Relative paths, so the site works on Vercel, GitHub Pages or any folder
  base: './',
  plugins: [react()],
  server: { hmr: process.env.DISABLE_HMR !== 'true' },
});
