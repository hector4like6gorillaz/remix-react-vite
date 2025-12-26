export interface IBaseApi<T> {
  code: number
  data: T  
  message: string
  success: boolean
}

export interface IBaseApiGoogle<T> extends IBaseApi<T> {
  errorCode: string
}

export interface ISelectPicker {
  label: string
  value: string
}