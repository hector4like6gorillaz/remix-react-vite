import type { MsalClientConfig } from './masal.types'

let configPromise: Promise<MsalClientConfig> | null = null

export const getConfigAzure = async (): Promise<MsalClientConfig> => {
  if (!configPromise) {
    configPromise = fetch('/internal/msal-config', {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      cache: 'no-store',
    }).then(async (response) => {
      if (!response.ok) {
        throw new Error(
          `Error obteniendo configuración de Azure: ${response.status}`,
        )
      }

      const config = (await response.json()) as MsalClientConfig

      if (!config.clientId || !config.tenantId || !config.authority) {
        throw new Error('Configuración de Azure incompleta.')
      }

      return config
    })
  }

  return configPromise
}
