import { useState, useEffect } from 'react'
import { Outlet } from 'react-router'
import useSplash from '~/hooks/useSplash'
import SplashModule from '~/pages/splash/SplashModule'

const SplashLogic = () => {
  const { splashDone } = useSplash()

  if (!splashDone) {
    return <SplashModule />
  }

  return <Outlet />
}

const SplashInit = () => {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    //    return null
    // Opcional: Si quieres que se vea algo mientras carga el JS:
    return <div className="w-screen h-screen bg-white" />
  }

  return <SplashLogic />
}

export default SplashInit
