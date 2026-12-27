import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// On GitHub Pages the app is served from /who-am-i/, locally from /
export default defineConfig({
  base: process.env.GITHUB_PAGES ? '/who-am-i/' : '/',
  plugins: [vue()],
})
