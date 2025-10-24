import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/users': 'http://localhost:3000',
      '/skills': 'http://localhost:3000',
      '/matches': 'http://localhost:3000',
      '/feedback': 'http://localhost:3000',
      '/user-skills': 'http://localhost:3000'
    }
  }
})
