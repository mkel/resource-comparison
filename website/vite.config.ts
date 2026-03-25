import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteStaticCopy } from 'vite-plugin-static-copy'
import path from 'path'

export default defineConfig({
  plugins: [
    react(),
    viteStaticCopy({
      targets: [
        { src: '../final_results.csv', dest: 'data' },
        { src: '../activities.csv', dest: 'data' },
        { src: '../source_data.csv', dest: 'data' },
        { src: '../assumptions.csv', dest: 'data' },
        { src: '../doc/01_scope_and_assumptions.md', dest: 'data' },
        { src: '../report.md', dest: 'data' },
        {
          src: '../cross-check/check-with-ChatGPT-extended-thinking/cross-check-analysis.md',
          dest: 'data',
        },
        {
          src: '../cross-check/check-with-ChatGPT-extended-thinking/cross-check-response.md',
          dest: 'data',
        },
        {
          src: '../cross-check/check-with-ChatGPT-extended-thinking/*.png',
          dest: 'data/cross-check',
        },
        {
          src: '../cross-check/check-with-ChatGPT-extended-thinking/*.csv',
          dest: 'data/cross-check',
        },
        {
          src: '../cross-check/check-with-ChatGPT-extended-thinking/*.ipynb',
          dest: 'data/cross-check',
        },
      ],
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    globals: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-charts': ['recharts'],
          'vendor-ui': [
            '@radix-ui/react-accordion',
            '@radix-ui/react-dialog',
            '@radix-ui/react-tabs',
            '@radix-ui/react-switch',
            '@radix-ui/react-tooltip',
          ],
        },
      },
    },
  },
})
