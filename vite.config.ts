import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // To test the contact form locally, run `php -S localhost:8000 -t public` and set
  // VITE_API_PROXY=http://localhost:8000 in .env.local: /api requests are then forwarded there.
  const { VITE_API_PROXY } = loadEnv(mode, process.cwd())
  return {
    plugins: [react()],
    server: VITE_API_PROXY ? { proxy: { '/api': VITE_API_PROXY } } : undefined,
  }
})
