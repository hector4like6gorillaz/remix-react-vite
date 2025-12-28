import dotenv from 'dotenv'
import fs from 'fs'
import { createRequestHandler } from '@react-router/express'
import compression from 'compression'
import express from 'express'
import morgan from 'morgan'
import path from 'path'
import { fileURLToPath } from 'url'
import { createProxyMiddleware } from 'http-proxy-middleware'

// --- 1. LÓGICA DE CARGA DE VARIABLES DE ENTORNO ---
// Esto debe ir ANTES de cualquier uso de process.env
if (fs.existsSync('/secrets/.env')) {
  // Caso Producción (Cloud Run): Lee del volumen montado
  console.log('🔒 Cargando variables desde Secret Manager (/secrets/.env)')
  dotenv.config({ path: '/secrets/.env' })
} else {
  // Caso Local: Lee del archivo .env en la raíz
  console.log('📄 Cargando variables desde .env local')
  dotenv.config()
}
// --------------------------------------------------

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()

app.use(compression())
app.disable('x-powered-by')

// --- PROXY ---
// Ahora process.env.API_BASE_URL ya tiene valor gracias al bloque de arriba
const apiBaseUrl = process.env.API_BASE_URL || 'https://tu-backend-real.com'
console.log(`🔌 Configurando Proxy: /api -> ${apiBaseUrl}`)

app.use(
  '/api',
  createProxyMiddleware({
    target: apiBaseUrl,
    changeOrigin: true,
    secure: false,
    pathRewrite: { '^/api': '' },
  })
)

// --- STATIC FILES ---
const clientBuildPath = path.join(__dirname, 'build', 'client')
const assetsBuildPath = path.join(clientBuildPath, 'assets')

console.log('📂 Ruta Assets Física:', assetsBuildPath)

app.use(
  '/assets',
  express.static(assetsBuildPath, {
    immutable: true,
    maxAge: '1y',
    fallthrough: false,
  })
)
app.use(express.static(clientBuildPath, { maxAge: '1h' }))
app.use(morgan('tiny'))

// --- SSR ---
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

app.listen(port, '0.0.0.0', () => {
  console.log(`✅ Express server listening on http://0.0.0.0:${port}`)
  console.log(`📂 Sirviendo estáticos desde: ${clientBuildPath}`)
})