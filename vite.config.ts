import react from '@vitejs/plugin-react'
import path from 'path'
import { defineConfig } from 'vite'
import { blogPlugin } from './scripts/vite-plugin-blog'

export default defineConfig({
  plugins: [blogPlugin(), react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
