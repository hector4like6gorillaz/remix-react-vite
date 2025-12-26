// ~/services/auth/msal.service.ts
import { PublicClientApplication } from '@azure/msal-browser'
import { getConfigAzure } from '~/configs/azure-config' // Importamos la función

let msalInstance: PublicClientApplication | undefined

export const getMsalInstance = async (): Promise<PublicClientApplication> => {
  if (typeof window === 'undefined') {
    throw new Error('MSAL no puede instanciarse en el servidor')
  }

  if (msalInstance) {
    return msalInstance
  }

  // 1. Generamos la config AQUI, asegurando que window.ENV ya existe
  const config = getConfigAzure()

  // Debug: Verifica en la consola del navegador qué está llegando
  console.log('🔵 Inicializando MSAL con config:', config)

  // Validación de seguridad para evitar el error "Invalid URL"
  if (!config.auth.authority || !config.auth.clientId) {
    throw new Error(
      'La configuración de MSAL (Authority o ClientID) está vacía. Revisa tus variables de entorno.',
    )
  }

  // 2. Pasamos la config generada
  msalInstance = new PublicClientApplication(config)

  await msalInstance.initialize()

  return msalInstance
}
