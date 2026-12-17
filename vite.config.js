import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // 相對路徑：dist/ 放到任何子目錄（例如 GitHub Pages）都能開
  base: './',
  build: {
    // 兩個頁面：朗讀（index.html）和發音規則說明（pronunciation.html）
    rollupOptions: {
      input: {
        main: 'index.html',
        pronunciation: 'pronunciation.html',
      },
    },
  },
});
