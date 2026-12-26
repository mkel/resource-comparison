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
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    globals: true,
  },
  build: {
    // The default of Vite 5, so that the browsers that worked before still work (the default of Vite 8
    // starts at Safari 16.4 and Chrome 111).
    target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'],
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'vendor-react',
              test: /node_modules\/(react|react-dom|scheduler)\//,
              priority: 3,
            },
            { name: 'vendor-charts', test: /node_modules\/recharts\//, priority: 2 },
            {
              name: 'vendor-ui',
              test: /node_modules\/@radix-ui\/react-(accordion|dialog|tabs|switch|tooltip)\//,
              priority: 1,
            },
          ],
        },
      },
    },
  },
})
