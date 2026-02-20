import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { PasswordPolicyModel } from '../models/PasswordPolicyModel'

export const usePasswordPolicy: ApiQueryHook<
  typeof QUERY_KEY.PASSWORD_POLICY,
  PasswordPolicyModel
> = (queryParams, options = {}) => {
  const [params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.PASSWORD_POLICY, ...queryParams],
    queryFn: async (context) => {
      return api.getPasswordPolicy({
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new PasswordPolicyModel(data),
    ...options
  })
}
