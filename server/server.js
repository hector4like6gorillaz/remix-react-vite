import { createRequestHandler } from '@react-router/express'
import compression from 'compression'
import express from 'express'
import morgan from 'morgan'

import './config/env.js'

import { serverBuildPath } from './config/paths.js'

import msalRouter from './routes/msal.route.js'
import storageRouter from './routes/storage.route.js'
import accessRoute from './routes/access.route.js'

import apiProxy from './proxy/api.proxy.js'

import staticMiddleware from './middleware/static.middleware.js'

// ============================================================
// EXPRESS
// ============================================================

const app = express()

app.use(compression())

app.disable('x-powered-by')

// ============================================================
// INTERNAL ROUTES
// ============================================================

app.use('/internal', accessRoute)

app.use(msalRouter)

app.use(storageRouter)


// ============================================================
// API PROXY
// ============================================================
//
// Navegador:
//     /api/...
//
// Express:
//     API_BASE_URL
//
// API_BASE_URL nunca se entrega al navegador.
// ============================================================

app.use('/api', apiProxy)

// ============================================================
// STATIC FILES
// ============================================================

staticMiddleware(app)

// ============================================================
// LOGGING
// ============================================================

app.use(morgan('tiny'))

// ============================================================
// REACT ROUTER SSR
// ============================================================

app.use(
  createRequestHandler({
    build: async () => {
      const build = await import(serverBuildPath)

      return build
    },
  }),
)

// ============================================================
// START SERVER
// ============================================================

const port = process.env.PORT || 5173

app.listen(port, '0.0.0.0', () => {
  console.log(`✅ Express server listening on http://0.0.0.0:${port}`)

  console.log(`📂 Sirviendo estáticos desde: ${process.cwd()}`)
})
