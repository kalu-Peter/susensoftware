import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // To test the contact form locally, run `php -S localhost:8000 -t public` and set
  // VITE_API_PROXY=http://localhost:8000 in .env.local: /api requests are then forwarded there.
  const { VITE_API_PROXY } = loadEnv(mode, process.cwd())
  return {
    plugins: [react()],
    server: VITE_API_PROXY
      ? {
          proxy: {
            // php -S ignores .htaccess, so map /api/contact to the PHP file here.
            '/api': { target: VITE_API_PROXY, rewrite: (p) => p.replace(/^\/api\/contact\/?$/, '/api/contact.php') },
          },
        }
      : undefined,
  }
})
