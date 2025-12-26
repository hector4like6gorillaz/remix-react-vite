import { type RouteConfig, index, route } from '@react-router/dev/routes'

export default [
  // CAMBIO: Apuntamos el index a nuestro archivo de redirección
  index('routes/_index.tsx'),

  route('pokemon', 'routes/pokemon.tsx'),
  route('close-session', 'routes/close-session.tsx'),

  // Tu estructura anidada se mantiene igual
  route('', 'routes/SplashInit.tsx', [
    route('', 'routes/hideOnAutenticated.tsx', [
      route('login', 'routes/login.tsx'),
    ]),
    route('', 'routes/PrivateRoute.tsx', [
      route('', 'routes/MainLayout.tsx', [
        route('dashboard', 'routes/dashboard.tsx'),
        route('claveter', 'routes/claveter.tsx'),
      ]),
    ]),
  ]),

  route('*', 'routes/404.tsx'),
] satisfies RouteConfig
