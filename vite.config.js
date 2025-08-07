import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: { outDir: 'build' }, // To match CRA's output folder
  resolve: {
    alias: { '@': '/src' }
  }
});
