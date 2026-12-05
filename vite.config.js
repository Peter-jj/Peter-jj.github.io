import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: './',
  publicDir: false,
  build: {
    assetsInlineLimit: Infinity,
    modulePreload: false,
    rolldownOptions: { input: ['index.html', 'publications.html', 'service.html'] }
  }
})
