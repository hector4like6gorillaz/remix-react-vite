// app/routes/_index.tsx
import { redirect } from 'react-router' // O de @remix-run/node si usas adaptador

export const loader = async () => {
  return redirect('/claveter')
}

// Un componente vacío, nunca se verá porque el loader redirecciona antes
export default function Index() {
  return null
}
