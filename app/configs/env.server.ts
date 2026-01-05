export function getServerEnv() {
  const isLocalDev = process.env.FORCE_PROXY === 'true'

  return {
    API_BASE_URL: isLocalDev ? '/api' : process.env.API_BASE_URL || '',

    FORCE_PROXY: process.env.FORCE_PROXY || 'false',
    STORAGE_ENCRYPTION_KEY: process.env.STORAGE_ENCRYPTION_KEY || '',

    AZURE_REDIRECT_URI: isLocalDev
      ? 'http://localhost:5173'
      : process.env.AZURE_REDIRECT_URI || '',

    AZURE_TENANT_ID: process.env.AZURE_TENANT_ID || '',
    AZURE_CLIENT_ID: process.env.AZURE_CLIENT_ID || '',
    AZURE_JWKS_URL: process.env.AZURE_JWKS_URL || '',
  }
}

export type EnvConfig = ReturnType<typeof getServerEnv>
