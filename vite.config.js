import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import fs from 'fs'

// КОНФИГУРАЦИЯ БАЗОВОГО ПУТИ - МЕНЯЙТЕ ЗДЕСЬ
const BASE_PATH = process.env.NODE_ENV === 'production' ? '/' : '/'

// vite preview отдаёт всё с "Cache-Control: no-cache", и браузер перепроверяет каждую картинку.
// /assets/* содержит хеш в имени - кешируем навсегда, /img/* - на сутки.
// Если заменяете картинку в public/img и она нужна сразу, меняйте имя файла.
const staticCacheHeaders = () => ({
  name: 'static-cache-headers',
  configurePreviewServer(server) {
    const distDir = path.resolve(server.config.root, server.config.build.outDir)
    server.middlewares.use((req, res, next) => {
      const [, dir] = req.url.match(/^\/(assets|img)\//) ?? []
      if (dir) {
        try {
          const file = path.join(distDir, decodeURIComponent(req.url.split('?')[0]))
          // Только для существующих файлов, чтобы не закешировать 404 после деплоя
          if (fs.existsSync(file)) {
            res.setHeader('Cache-Control', dir === 'assets'
              ? 'public, max-age=31536000, immutable'
              : 'public, max-age=86400')
          }
        } catch {
          // Некорректный URL - пусть обработает сам vite
        }
      }
      next()
    })
  }
})

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), staticCacheHeaders()],
  base: BASE_PATH,
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        assetFileNames: 'assets/[name].[hash].[ext]'
      }
    }
  },
  server: {
    port: 5173,
    host: true,
    cors: true
  },
  preview: {
    port: 85,
    host: true,
    cors: true,
    allowedHosts: ['oz-makon-business.gh.uz', 'localhost', '0.0.0.0']
  }
})
