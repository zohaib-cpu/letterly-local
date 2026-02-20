import { API_USER_TYPE, USER_TYPE } from '@/data/user-type'

export const getUserTypeValue = (key: string): USER_TYPE => {
  const enumKey = key.toUpperCase() as USER_TYPE
  return API_USER_TYPE[enumKey] as unknown as USER_TYPE
}
