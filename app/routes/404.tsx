import type { Route } from './+types/404'
import NotFoundPage from '~/pages/404/NotFound'

export function meta({}: Route.MetaArgs) {
  return [
    { title: '404' },
    { name: '404 not found', content: 'Not found page' },
  ]
}

export default function Pokemon() {
  return <NotFoundPage />
}
