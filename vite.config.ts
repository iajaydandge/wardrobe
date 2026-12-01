import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const basePath =
  (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env
    ?.VITE_BASE_PATH || '/'

export default defineConfig({
  base: basePath,
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      '~': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  plugins: [
    tailwindcss(),
    tanstackStart({
      prerender: {
        enabled: true,
        autoSubfolderIndex: true,
        crawlLinks: true,
        failOnError: true,
      },
      spa: {
        enabled: true,
        maskPath: '/',
        prerender: {
          enabled: true,
          outputPath: '/404.html',
          crawlLinks: false,
          retryCount: 1,
        },
      },
    }),
    viteReact(),
  ],
})
