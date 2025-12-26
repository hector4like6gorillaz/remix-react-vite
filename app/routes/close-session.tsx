import type { Route } from './+types/close-session'
import CloseSessionModule from '~/pages/close-session/CloseSessionModule'

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Cerrando sesión' },
    { name: 'Cerrando sesion', content: 'Se esta cerrando tu sesión' },
  ]
}

export default function Pokemon() {
  return <CloseSessionModule />
}
