import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router'
import { mapRoutes } from '~/shared/routes/routesMap'

import type { RootState } from '~/store'

const PrivateRoute = () => {
  const {
    userInfo: user,
    splashDone,
    isAutenticated,
  } = useSelector((state: RootState) => state.user)
  if (!splashDone && isAutenticated) return null
  return user !== null ? <Outlet /> : <Navigate to={mapRoutes.login} />
}

export default PrivateRoute
