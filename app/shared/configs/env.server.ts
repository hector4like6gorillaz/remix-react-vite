// app/services/env.server.ts

// app/services/env.server.ts

export function getServerEnv() {
  return {
    ENVIRONMENT: process.env.APP_ENV || 'dev',
    // Variables de api
    API_BASE_URL: process.env.API_BASE_URL || 'http://localhost:3000',
    FORCE_PROXY: process.env.FORCE_PROXY || 'false',
    // Variables de localForage
    STORAGE_ENCRYPTION_KEY: process.env.STORAGE_ENCRYPTION_KEY || '',
    // Variables de Azure
    AZURE_REDIRECT_URI: process.env.AZURE_REDIRECT_URI || '',
    AZURE_TENANT_ID: process.env.AZURE_TENANT_ID || '',
    AZURE_CLIENT_ID: process.env.AZURE_CLIENT_ID || '',
    AZURE_JWKS_URL: process.env.AZURE_JWKS_URL || '',
  }
}

// TypeScript actualizará automáticamente el tipo EnvConfig si usaste ReturnType<typeof getServerEnv>

// Definimos el tipo para usarlo en el front
export type EnvConfig = ReturnType<typeof getServerEnv>
