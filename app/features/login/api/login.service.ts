import { AUTHSERVICE, SERVICE } from '~/shared/http/axios'
import type { ILoginResponse } from '../login.interface'
import type { IBaseApi } from '~/interfaces/baseApi.interface'

export const postLogin = async (body: {
  token: string
}): Promise<IBaseApi<ILoginResponse>> => {
  const { data } = await SERVICE.post(`/v1/general/seguridad/login`, body)
  return data
}
export const getLoginPrueba = async (): Promise<any> => {
  const { data } = await AUTHSERVICE.get(`/v1/general/seguridad/ejemplo-auth`)
  return data
}
