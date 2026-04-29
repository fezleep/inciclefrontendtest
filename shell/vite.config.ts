import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from "@module-federation/vite";
export default defineConfig({
  plugins: [
    react(),
    federation({
  name: 'shell',
  remotes: {
    remote_workflow: {
      type: 'module',
      name: 'remote_workflow',
      entry: 'http://localhost:5001/remoteEntry.js',
    },
  },
  shared: {
    react: { singleton: true, requiredVersion: '18.2.0' },
    'react-dom': { singleton: true, requiredVersion: '18.2.0' },
  },
})
  ],
  server: {
    port: 5173,
  },
})