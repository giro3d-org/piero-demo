import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { nodePolyfills } from 'vite-plugin-node-polyfills'

// https://vite.dev/config/
export default defineConfig({
  optimizeDeps: {
    // We have an issue with the cityjson-three-loader which can be resolved by not optimizing it
    // however it depends on earcut which _has_ to be optimized (because giro3d also depends on it)
    exclude: ['cityjson-threejs-loader'],
    include: ['earcut'],
  },
  plugins: [
    vue(),
    vueDevTools(),
    nodePolyfills({
      // Whether to polyfill specific globals.
      globals: {
        Buffer: true, // can also be 'build', 'dev', or false
        global: true,
        process: true,
      },
      // Whether to polyfill `node:` protocol imports.
      protocolImports: true,
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
