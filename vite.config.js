import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  server: {
    // SPA fallback: any route that isn't a real file gets index.html
    // so /chat-agent doesn't 404 on hard refresh
    historyApiFallback: true,
  },
})