import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Forwards /api calls to Laravel, so no CORS setup is needed in development
  server: { proxy: { '/api': 'http://127.0.0.1:8000' } },
})
