import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: './',
  plugins: [vue()],
  server: {
    open: true,
    port: 5173,
  },
  build: {
    outDir: 'docs',
    assetsDir: 'static',
    emptyOutDir: true,
  },
})
