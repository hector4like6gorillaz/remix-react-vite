import type { EnvConfig } from '../configs/env.server'

declare global {
  interface Window {
    ENV: EnvConfig
  }
}
