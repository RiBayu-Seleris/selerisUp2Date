import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'
import { defineConfig, type Plugin, type PluginOption, type PreviewServer, type ViteDevServer } from 'vite'
import { workshopStaticMeta } from './build/workshopStaticMeta.ts'

const ISOLATED_ROUTE_PREFIXES = ['/face-tracking', '/vendor/seleris-rppg/']

function needsIsolation(url = ''): boolean {
  return ISOLATED_ROUTE_PREFIXES.some((prefix) => url.startsWith(prefix))
}

function scannerIsolation(): Plugin {
  const installHeaders = (server: ViteDevServer | PreviewServer) => {
    server.middlewares.use((request, response, next) => {
      if (needsIsolation(request.url)) {
        response.setHeader('Cross-Origin-Opener-Policy', 'same-origin')
        response.setHeader('Cross-Origin-Embedder-Policy', 'credentialless')
      }
      next()
    })
  }

  return {
    name: 'isolasi-pemindai',
    configureServer: installHeaders,
    configurePreviewServer: installHeaders,
  }
}

function bundleAnalyzer(): PluginOption {
  if (process.env.ANALYZE !== 'true') return null
  return visualizer({
    open: true,
    gzipSize: true,
    brotliSize: true,
    filename: 'dist/stats.html',
  }) as PluginOption
}

function vendorChunkName(id: string): string | undefined {
  if (!id.includes('node_modules')) return undefined
  if (id.includes('swiper')) return 'swiper'
  if (id.includes('/gsap/')) return 'animation'
  return 'vendor'
}

export default defineConfig({
  server: {
    allowedHosts: ['954cd8c1ef8e.ngrok-free.app'],
    port: 5179,
    proxy: {
      '/api': {
        target: process.env.VITE_PROXY_TARGET || 'https://sentris-api.seleris.ai',
        changeOrigin: true,
      },
    },
  },
  plugins: [react(), scannerIsolation(), workshopStaticMeta(), bundleAnalyzer()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@productComponents': fileURLToPath(new URL('./src/components/Products/ReusableComponents', import.meta.url)),
    },
  },
  css: {
    modules: {
      localsConvention: 'camelCaseOnly',
    },
  },
  build: {
    target: 'es2018',
    cssCodeSplit: true,
    sourcemap: false,
    rolldownOptions: {
      output: {
        manualChunks: vendorChunkName,
      },
    },
  },
})
