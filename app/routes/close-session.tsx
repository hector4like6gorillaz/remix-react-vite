import CloseSessionModule from '~/features/close-session/CloseSessionModule'

export function meta() {
  return [
    { title: 'Cerrando sesión' },
    { name: 'Cerrando sesion', content: 'Se esta cerrando tu sesión' },
  ]
}

export default function Pokemon() {
  return <CloseSessionModule />
}
