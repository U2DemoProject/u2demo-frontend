import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'https://api.u2demo.exaion.com',
        changeOrigin: true,
        secure: true,
        configure: (proxy) => {
          // The API sets its auth cookies with `Secure` and `SameSite=Strict`.
          // Over http://localhost the browser would drop a `Secure` cookie, so in
          // local dev we strip it (and relax SameSite) so the session persists.
          // This only affects the dev proxy — production is served over HTTPS.
          proxy.on('proxyRes', (proxyRes) => {
            const cookies = proxyRes.headers['set-cookie']
            if (cookies) {
              proxyRes.headers['set-cookie'] = cookies.map((cookie) =>
                cookie
                  .replace(/;\s*Secure/gi, '')
                  .replace(/;\s*SameSite=Strict/gi, '; SameSite=Lax'),
              )
            }
          })
        },
      },
    },
  },
})
