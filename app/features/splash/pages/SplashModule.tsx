import { useEffect, useState } from 'react'
import AnaLogo from '~/assets/logos/AnaLogo'

const SplashModule = () => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const t1 = setTimeout(() => {
      setProgress(25)
    }, 500)

    const t2 = setTimeout(() => {
      setProgress(100)
    }, 500 + 1000)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  return (
    <div className="fixed w-full h-full bg-white z-50 flex flex-col items-center justify-center">
      <div>
        <AnaLogo className="w-120 h-auto fill-primary" />
        <div className="w-full bg-gray-200 rounded-full h-2 mt-2 overflow-hidden">
          <div
            className="bg-primary h-full transition-all duration-500 ease-in-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  )
}

export default SplashModule
