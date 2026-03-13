import type { EnvConfig } from '../shared/configs/env.server'

declare global {
  interface Window {
    ENV: EnvConfig
  }
}
