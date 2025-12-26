import axios from 'axios'
import { getItemForage } from './localForage/localForage.store'
import { storeKeys, localForageKeys } from './localForage/keys'

const getEnv = (key: keyof Window['ENV']) => {
  if (typeof window !== 'undefined' && window.ENV) {
    return window.ENV[key]
  }
  return null
}

const isLocalDev = getEnv('FORCE_PROXY') === 'true'
const apiBaseUrl = getEnv('API_BASE_URL')

export const baseURL = isLocalDev ? '/api' : apiBaseUrl || '/api-fallback'

const getSecureToken = async (): Promise<string | null> => {
  try {
    const token = await getItemForage({
      store: storeKeys.authentication,
      key: localForageKeys.token,
    })
    return token ?? null
  } catch {
    return null
  }
}

const createAxiosInstance = (contentType = 'application/json') => {
  const instance = axios.create({
    baseURL,
    headers: { 'Content-Type': `${contentType}; charset=utf-8` },
  })
  return instance
}

const SERVICE = createAxiosInstance()
const SERVICE_FORMDATA = createAxiosInstance('multipart/form-data')

const AUTHSERVICE = createAxiosInstance()
const AUTHSERVICE_FORMDATA = createAxiosInstance('multipart/form-data')

// Usamos un interceptor para añadir el token a las peticiones de AUTHSERVICE
const authServices = [AUTHSERVICE, AUTHSERVICE_FORMDATA]

authServices.forEach((service) => {
  service.interceptors.request.use(
    async (config) => {
      const token = await getSecureToken()

      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      } else {
        return Promise.reject(new Error('No token found'))
      }
      return config
    },
    (error) => Promise.reject(error),
  )
})

export { SERVICE, AUTHSERVICE, AUTHSERVICE_FORMDATA, SERVICE_FORMDATA }
