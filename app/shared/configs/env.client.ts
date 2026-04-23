// app/services/env.client.ts

import type { AppEnv } from './env.shared'

export function getClientEnv(): AppEnv {
  if (typeof window === 'undefined') {
    // SSR fallback: NO ROMPER
    return {
      ENVIRONMENT: '',
      API_BASE_URL: '',
      FORCE_PROXY: false,
      STORAGE_ENCRYPTION_KEY: '',
      AZURE_REDIRECT_URI: '',
      AZURE_TENANT_ID: '',
      AZURE_CLIENT_ID: '',
      AZURE_JWKS_URL: '',
    }
  }

  return (window as any).__ENV__ as AppEnv
}
