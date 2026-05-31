import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0', // Allows connections from outside the container
    port: 3000,      // Matches the port you want to use
    strictPort: true, // Prevents Vite from automatically trying another port
    
    // Crucial fix for Blocked Origin / WebSocket errors:
    hmr: {
      clientPort: 3000, // Forces the browser to connect to the correct mapped port
    },
    
  },
})
