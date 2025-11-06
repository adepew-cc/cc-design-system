import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    dedupe: ['@mantine/core', '@mantine/hooks', 'react', 'react-dom']
  },
  optimizeDeps: {
    include: ['@clearcompany/clearco-ui']
  }
})
