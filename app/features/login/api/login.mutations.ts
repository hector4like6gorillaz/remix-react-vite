import { useMutation } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import type { IBaseApi } from '~/interfaces/baseApi.interface'
import type { IApiErrorResponse } from '~/interfaces/errors.interface'
import type { ILoginResponse } from '../login.interface'
import { postLogin } from './login.service'

export const usePostLogin = () => {
  return useMutation<
    IBaseApi<ILoginResponse>,
    AxiosError<IApiErrorResponse>,
    { token: string }
  >({
    mutationFn: postLogin,
  })
}
