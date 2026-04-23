// app/services/env.shared.ts
export type AppEnv = {
  ENVIRONMENT: string
  API_BASE_URL: string
  FORCE_PROXY: boolean
  STORAGE_ENCRYPTION_KEY: string
  AZURE_REDIRECT_URI: string
  AZURE_TENANT_ID: string
  AZURE_CLIENT_ID: string
  AZURE_JWKS_URL: string
}
