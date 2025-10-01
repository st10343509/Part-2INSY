import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    https: {
      key: fs.readFileSync(new URL('./certs/tls.key', import.meta.url)),
      cert: fs.readFileSync(new URL('./certs/tls.crt', import.meta.url)),
    },
  },
})
