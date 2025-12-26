import type { Route } from './+types/dashboard'
import DasboardModule from '~/pages/dashboard/DasboardModule'

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Dashboard' },
    { name: 'Dashboard module', content: 'You are in the dashboard' },
  ]
}

export default function Pokemon() {
  return <DasboardModule />
}
