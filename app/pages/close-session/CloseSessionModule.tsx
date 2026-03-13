import { Spin } from 'antd'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import AnaLogo from '~/assets/logos/AnaLogo'

import useCommonFunctions from '~/shared/hooks/useCommonFunctions'
import { mapRoutes } from '~/shared/routes/routesMap'
import { localForageKeys, storeKeys } from '~/shared/storage/keys'
import { removeItemForage } from '~/shared/storage/localForage.store'
import { handleAutenticated } from '~/store/reducers/userSlice'

const CloseSessionModule = () => {
  const dispatch = useDispatch()
  useCommonFunctions({
    redirect: true,
    path: mapRoutes.login,
    delay: 3000,
  })

  useEffect(() => {
    removeItemForage({
      store: storeKeys.authentication,
      key: localForageKeys.token,
    })
    dispatch(handleAutenticated(false))
  }, [])

  return (
    <div className="fixed w-full h-full z-50 flex flex-col items-center justify-center">
      <AnaLogo className="w-120 h-auto fill-primary stroke-primary" />

      <Spin spinning />
      <h1 className="text-xl tablet:text-2xl desktop:text-[2rem]">
        Cerrando sesion
      </h1>
      <p>Ve por un cafe...</p>
    </div>
  )
}

export default CloseSessionModule
