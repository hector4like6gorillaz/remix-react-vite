import { type RouteConfig, index, route } from '@react-router/dev/routes'
import { mapRoutes } from './shared/routes/routesMap'

export default [
  index('routes/_index.tsx'),

  route(mapRoutes.closeSession, 'routes/close-session.tsx'),
  route(mapRoutes.home, 'routes/home.tsx'),

  route('', 'routes/SplashInit.tsx', [
    route('', 'routes/hideOnAutenticated.tsx', [
      route(mapRoutes.login, 'routes/login.tsx'),
    ]),
    route('', 'routes/PrivateRoute.tsx', [
      route('', 'routes/MainLayout.tsx', [
        route(mapRoutes.dashboard, 'routes/dashboard.tsx'),
      ]),
    ]),
  ]),

  route('*', 'routes/404.tsx'),
] satisfies RouteConfig
