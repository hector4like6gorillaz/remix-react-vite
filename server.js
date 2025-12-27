import 'dotenv/config'
import { createRequestHandler } from '@react-router/express'
import compression from 'compression'
import express from 'express'
import morgan from 'morgan'
import path from 'path'
import { fileURLToPath } from 'url'
// 1. IMPORTAR EL MIDDLEWARE DE PROXY
import { createProxyMiddleware } from 'http-proxy-middleware'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()

app.use(compression())
app.disable('x-powered-by')

// --- CONFIGURACIÓN DEL PROXY (Force Proxy) ---
// Esto replica lo que tenías en vite.config.ts
const apiBaseUrl = process.env.API_BASE_URL || 'https://tu-backend-real.com'

console.log(`🔌 Configurando Proxy: /api -> ${apiBaseUrl}`)

app.use(
  '/api', // 1. Atrapamos todo lo que empiece con /api
  createProxyMiddleware({
    target: apiBaseUrl, // 2. Lo mandamos al backend real
    changeOrigin: true,
    secure: false, // Por si tu backend tiene https con certificado auto-firmado
    pathRewrite: {
      '^/api': '', // 3. Quitamos el prefijo '/api' antes de enviarlo (igual que en Vite)
    },
    // Opcional: Logs para ver si funciona
    onProxyReq: (proxyReq, req, res) => {
      // console.log(`[Proxy] ${req.method} ${req.path} -> ${apiBaseUrl}${proxyReq.path}`);
    },
  })
)
// ---------------------------------------------

const assetsBuildPath = path.join(__dirname, 'build', 'client', 'assets')
const publicBuildPath = path.join(__dirname, 'build', 'client')

console.log('📂 Ruta Assets Física:', assetsBuildPath)

app.use(
  '/assets',
  express.static(assetsBuildPath, {
    immutable: true,
    maxAge: '1y',
    fallthrough: false,
  })
)
app.use(express.static(publicBuildPath, { maxAge: '1h' }))
app.use(morgan('tiny'))

app.use(
  createRequestHandler({
    build: async () => {
      const serverBuildPath = path.join(
        __dirname,
        'build',
        'server',
        'index.js'
      )
      const build = await import(serverBuildPath)
      return build
    },
  })
)

const port = process.env.PORT || 3000

// CAMBIO AQUÍ: Agregamos el host "0.0.0.0" explícitamente
app.listen(port, '0.0.0.0', () => {
  console.log(`✅ Express server listening on http://0.0.0.0:${port}`)
  console.log(`📂 Sirviendo estáticos desde: ${clientBuildPath}`)
})
