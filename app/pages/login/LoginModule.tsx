import AnaLogo from '~/assets/logos/AnaLogo'
import useLogin from '~/features/login/hooks/useLogin'
import { AiOutlineLoading3Quarters } from 'react-icons/ai'
import { Button } from 'antd'
import { FaMicrosoft } from 'react-icons/fa6'
import { memo } from 'react'

const LoginModule = () => {
  const { login, state } = useLogin()
  const { loading } = state

  return (
    <div className="bg-gradient-login w-full h-dvh flex items-center justify-center relative px-[2rem] tablet:px-[2rem] desktop:px-0 ultrawide:px-0 bg-black-100">
      <div
        className={`duration-500 relative w-92  bg-white flex flex-col items-center justify-center rounded-3xl shadow-[16px_20px_10.6px_0px_rgba(0,0,0,0.25)]`}
      >
        {loading && (
          <div className="absolute z-20 right-spacing-1-r bottom-spacing-1-r animate-spin">
            <AiOutlineLoading3Quarters className="fill-primary" />
          </div>
        )}
        <div className="h-20 bg-primary w-full rounded-t-3xl flex items-center justify-center top-title">
          <AnaLogo className="fill-white stroke-white h-16 some-algo" />
        </div>
        <div className="flex flex-col items-center">
          <div>
            <p className={`p-0! m-0! text-center text-[1.3rem]! mt-5!`}>
              Sistema Gestor de Claves ANA
            </p>
            <p className={`p-0! m-0! text-center text-[1.3rem]!`}>(SGC-ANA)</p>
          </div>

          <p className="p-0 m-0 text-xs text-black-300 mt-[1.56rem] mb-[0.82rem]">
            Inicia sesión con tu cuenta corporativa
          </p>
          <div
            className={`mb-[0.7rem] w-full flex flex-col items-start duration-500 h-16 opacity-100`}
          >
            <Button
              onClick={login}
              icon={<FaMicrosoft className="h-6 w-6" />}
              type="primary"
              className="w-full! h-[3.3rem]! hover:bg-primary-300! active:bg-primary-200! rounded-2xl! shadow-[10px_8px_10.6px_0px_rgba(0,0,0,0.25)]! button-loguin"
              loading={loading}
            >
              Iniciar sesion con Microsoft
            </Button>
          </div>
          <div className="mb-[3.8rem]">
            <p className="p-0 m-0 text-xs text-black-300 text-center">
              Al iniciar sesion aceptas nuestros términos
            </p>
            <p className="p-0 m-0 text-xs text-black-300 text-center">
              y condiciones
            </p>
          </div>
          <p className="p-0 m-0 mb-[0.65rem] text-[0.55rem] text-black-300 text-center">
            2025 Ana Seguros. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </div>
  )
}

export default memo(LoginModule)
