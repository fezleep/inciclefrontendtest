/// <reference types="vitest" />


import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from "@module-federation/vite";


export default defineConfig({

  plugins: [
    react(),
    federation({
      name: 'remote_workflow',
      filename: 'remoteEntry.js',
      exposes: {
        './App': './src/App.tsx',
      },
      
    }),
  ],
  server: {
    port: 5001,
  },


  
test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
  },
})