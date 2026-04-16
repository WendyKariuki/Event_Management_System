import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Separate vendor libraries like React into a separate chunk
          vendor: ['react', 'react-dom'],
        }
      }
    },
    // Increase the chunk size warning limit to 1000 kB (you can adjust this as needed)
    chunkSizeWarningLimit: 3000,
  }
})