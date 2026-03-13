import type { AxiosError } from 'axios'
import { useQuery } from 'react-query'
import { getUserInfo } from '~/features/splash/api/splash.service'
import type { IBaseApi } from '~/interfaces/baseApi.interface'
import type { CustomError } from '~/interfaces/errors.interface'

export const useUserInformation = () => {
  return useQuery<IBaseApi<any>, AxiosError<CustomError>>({
    queryKey: ['user-information-me'],
    queryFn: getUserInfo,
    refetchOnWindowFocus: false,
    retry: false,
  })
}
