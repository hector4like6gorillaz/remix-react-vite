import LoginModule from '~/features/login/pages/LoginModule'

export function meta() {
  //  {}: Route.MetaArgs
  return [
    { title: 'Login' },
    { name: 'Login module', content: 'Puedes iniciar sesión aqui' },
  ]
}

export default function Pokemon() {
  return <LoginModule />
}
