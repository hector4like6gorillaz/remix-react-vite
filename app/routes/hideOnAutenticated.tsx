import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Outlet, useNavigate } from 'react-router'
import { mapRoutes } from '~/shared/routes/routesMap'

import type { RootState } from '~/store'

const HideOnAutenticated = () => {
  const {
    splashDone,
    userInfo: user,
    isAutenticated,
  } = useSelector((state: RootState) => state.user)

  const navigate = useNavigate()
  const [shouldRender, setShouldRender] = useState(false)

  useEffect(() => {
    if (!splashDone) return
    if (user !== null && isAutenticated) {
      navigate(mapRoutes.claveteador, { replace: true })
    } else {
      setShouldRender(true)
    }
  }, [splashDone, user, isAutenticated])

  if (!shouldRender) return null

  return <Outlet />
}

export default HideOnAutenticated
