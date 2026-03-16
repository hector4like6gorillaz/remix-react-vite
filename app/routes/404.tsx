import NotFoundPage from '~/features/404/NotFound'

export function meta() {
  return [
    { title: '404' },
    { name: '404 not found', content: 'Not found page' },
  ]
}

export default function Pokemon() {
  return <NotFoundPage />
}
