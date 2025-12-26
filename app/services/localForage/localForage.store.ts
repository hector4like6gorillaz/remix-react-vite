import localforage from 'localforage'
import CryptoJS from 'crypto-js'

/* ===============================
 * 🛠️ UTILS: Obtener Env (Igual que en axios)
 * =============================== */
const getEnv = (key: keyof Window['ENV']) => {
  if (typeof window !== 'undefined' && window.ENV) {
    return window.ENV[key]
  }
  return null
}

/* ===============================
 * ⚙️ CONFIGURACIÓN GLOBAL
 * =============================== */

const envKey = getEnv('STORAGE_ENCRYPTION_KEY')

const DEFAULT_KEY = 'cambia-la-clave-de-encriptacion'

let FINAL_SECRET = DEFAULT_KEY
if (envKey && envKey.length > 0) {
  FINAL_SECRET = envKey
} else {
  if (typeof window !== 'undefined') {
    console.warn(
      '[⚠️ WARNING] STORAGE_ENCRYPTION_KEY no detectada en window.ENV. Usando clave por defecto.',
    )
  }
}

// Caché de instancias creadas
const storeInstances: Record<string, LocalForage> = {}

/* ===============================
 * 🧱 CREAR O REUTILIZAR INSTANCIAS
 * =============================== */
const getOrCreateStore = (storeName: string): LocalForage => {
  if (storeInstances[storeName]) return storeInstances[storeName]

  const instance = localforage.createInstance({
    name: 'Claveteador-db',
    storeName,
  })

  storeInstances[storeName] = instance
  return instance
}

/* ===============================
 * 🔒 ENCRIPTACIÓN OPCIONAL
 * =============================== */
const encrypt = (value: any): string => {
  const stringValue = JSON.stringify(value)
  return CryptoJS.AES.encrypt(stringValue, FINAL_SECRET).toString()
}

const decrypt = (encrypted: string): any => {
  const bytes = CryptoJS.AES.decrypt(encrypted, FINAL_SECRET)
  const decrypted = bytes.toString(CryptoJS.enc.Utf8)
  return JSON.parse(decrypted)
}

/* ===============================
 * 💾 SET ITEM
 * =============================== */
export const setItemForage = async ({
  store,
  key,
  value,
  useEncryption = true,
}: {
  store: string | LocalForage
  key: string
  value: any
  useEncryption?: boolean
}): Promise<void> => {
  try {
    const instance = typeof store === 'string' ? getOrCreateStore(store) : store
    const toSave = useEncryption ? encrypt(value) : JSON.stringify(value)
    await instance.setItem(key, toSave)
  } catch (error) {
    console.error(`[setItem] Error guardando ${key}`, error)
  }
}

/* ===============================
 * 📦 GET ITEM (O TODO EL STORE)
 * =============================== */
export const getItemForage = async ({
  store,
  key,
  useEncryption = true,
}: {
  store: string | LocalForage
  key?: string // 👈 opcional para traer todo
  useEncryption?: boolean
}): Promise<any | null> => {
  try {
    const instance = typeof store === 'string' ? getOrCreateStore(store) : store

    // Si no se pasa key → obtener todo el contenido
    if (!key) {
      const all: Record<string, any> = {}
      await instance.iterate((value, k) => {
        try {
          all[k] = useEncryption
            ? decrypt(value as string)
            : JSON.parse(value as string)
        } catch (err) {
          console.error(`[getItem] Error parseando ${k}`, err)
        }
      })
      return all
    }

    const data = await instance.getItem<string>(key)
    if (!data) return null
    return useEncryption ? decrypt(data) : JSON.parse(data)
  } catch (error) {
    console.error(
      `[getItem] Error obteniendo ${key ?? 'store completo'}`,
      error,
    )
    return null
  }
}

/* ===============================
 * ❌ REMOVE ITEM
 * =============================== */
export const removeItemForage = async ({
  store,
  key,
}: {
  store: string | LocalForage
  key: string
}): Promise<void> => {
  try {
    const instance = typeof store === 'string' ? getOrCreateStore(store) : store
    await instance.removeItem(key)
  } catch (error) {
    console.error(`[removeItem] Error eliminando ${key}`, error)
  }
}

/* ===============================
 * 🧹 CLEAR STORE
 * =============================== */
export const clearStoreForage = async (
  store: string | LocalForage,
): Promise<void> => {
  try {
    const instance = typeof store === 'string' ? getOrCreateStore(store) : store
    await instance.clear()
  } catch (error) {
    console.error('[clearStore] Error limpiando el store', error)
  }
}
/* ---------- 🧾 Obtener todos los valores como array ---------- */
/* ---------- 🧾 Obtener todos los valores como array ---------- */
export const getArrItems = async ({
  store,
  useEncryption = true,
}: {
  store: string | LocalForage
  useEncryption?: boolean
}): Promise<any[]> => {
  const arr: any[] = []

  try {
    // ✅ Permite pasar el nombre del store o la instancia directamente
    const instance = typeof store === 'string' ? getOrCreateStore(store) : store

    await instance.iterate((value, key) => {
      try {
        const item = useEncryption
          ? decrypt(value as string)
          : JSON.parse(value as string)
        arr.push(item)
      } catch (e) {
        console.warn(`[getArrItems] Error al procesar ${key}`, e)
      }
    })
  } catch (error) {
    console.error('[getArrItems] Error recorriendo la instancia', error)
  }

  return arr
}
