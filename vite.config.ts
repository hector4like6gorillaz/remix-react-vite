import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig(({ mode }) => {
  // Cargar variables para que estén disponibles en process.env durante el build
  const env = loadEnv(mode, process.cwd(), '')
  Object.assign(process.env, env)

  const targetUrl = env.API_BASE_URL || 'https://tu-backend-real.com'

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
      reactRouter(), // ¡Sin argumentos! El comando CLI se encarga del resto
      tsconfigPaths(),
    ],
  }
})
