import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  // Necesario para que server.js / desarrollo puedan leer las variables
  Object.assign(process.env, env)

  const targetUrl = env.API_BASE_URL || 'http://localhost:8080'

  /**
   * =========================================================
   * DEV INTERNAL CONFIG
   * =========================================================*/

  const internalConfigPlugin: Plugin = {
    name: 'internal-config',

    configureServer(server) {
      /**
       * -------------------------------------------------------
       * MSAL
       * -------------------------------------------------------
       */

      server.middlewares.use('/internal/msal-config', (_req, res) => {
        const tenantId = env.AZURE_TENANT_ID || ''

        const authority = env.AZURE_JWKS_URL
          ? env.AZURE_JWKS_URL.replace('<TENANT_ID>', tenantId)
          : tenantId
            ? `https://login.microsoftonline.com/${tenantId}`
            : ''

        const config = {
          clientId: env.AZURE_CLIENT_ID || '',

          tenantId,

          redirectUri: env.AZURE_REDIRECT_URI || 'http://localhost:5173',

          authority,
        }

        res.statusCode = 200

        res.setHeader('Content-Type', 'application/json')

        res.setHeader('Cache-Control', 'no-store')

        res.end(JSON.stringify(config))
      })

      /**
       * -------------------------------------------------------
       * STORAGE
       * -------------------------------------------------------
       *
       * Solo devuelve la clave necesaria para
       * LocalForage/CryptoJS.
       */

      server.middlewares.use('/internal/storage', (_req, res) => {
        const storageKey = env.STORAGE_ENCRYPTION_KEY || ''

        if (!storageKey) {
          res.statusCode = 500

          res.setHeader('Content-Type', 'application/json')

          res.end(
            JSON.stringify({
              error: 'Storage configuration unavailable',
            }),
          )

          return
        }

        res.statusCode = 200

        res.setHeader('Content-Type', 'application/json')

        res.setHeader('Cache-Control', 'no-store')

        res.end(
          JSON.stringify({
            key: storageKey,
          }),
        )
      })
    },
  }

  return {
    server: {
      port: 5173,

      proxy: {
        '/api': {
          target: targetUrl,
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },

    plugins: [
      tailwindcss(),
      reactRouter(),
      tsconfigPaths(),
      internalConfigPlugin,
    ],
  }
})
