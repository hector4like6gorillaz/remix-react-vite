import ClaveteadorModule from '~/pages/claveteador/ClaveteadorModule'
//import type { Route } from './+types/dashboard'

export function meta() {
//{}: Route.MetaArgs
  return [
    { title: 'Claveteador' },
    { name: 'Claveteador 2.0', content: 'You are in the claveteador v2' },
  ]
}

export default function claveter() {
  return <ClaveteadorModule />
}
