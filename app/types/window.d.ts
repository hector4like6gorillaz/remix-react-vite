import type { EnvConfig } from '../services/env.server'

declare global {
  interface Window {
    ENV: EnvConfig
  }
}
