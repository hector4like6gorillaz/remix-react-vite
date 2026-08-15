import { createProxyMiddleware } from 'http-proxy-middleware'
import { maskValue } from '../config/env.js'

// ============================================================
// API BASE URL
// ============================================================

const apiBaseUrl = process.env.API_BASE_URL || 'http://localhost:8080'

// ============================================================
// SAFE LOG
// ============================================================

console.log(`🔌 Configurando Proxy: /api -> ${maskValue(apiBaseUrl)}`)

// ============================================================
// PROXY
// ============================================================

const apiProxy = createProxyMiddleware({
  target: apiBaseUrl,
  changeOrigin: true,
  secure: false,
  pathRewrite: {
    '^/api': '',
  },
})

export default apiProxy
