export {}

/**
 * Runtime environment configuration exposed to the browser as `window.ENV`.
 *
 * Only NON-sensitive values belong here — secrets stay server-side and are
 * fetched over the `/internal/*` endpoints instead. All keys are optional so
 * consumers must handle the "not injected yet" case (see `getEnv`).
 */
export interface EnvConfig {
  ENVIRONMENT?: string
  API_BASE_URL?: string
  FORCE_PROXY?: string
  STORAGE_ENCRYPTION_KEY?: string
  AZURE_REDIRECT_URI?: string
  AZURE_TENANT_ID?: string
  AZURE_CLIENT_ID?: string
  AZURE_JWKS_URL?: string
}

declare global {
  interface Window {
    // Non-optional so `keyof Window['ENV']` stays usable; `getEnv` still guards
    // against it being absent at runtime (it is injected by the server shell).
    ENV: EnvConfig
  }
}
