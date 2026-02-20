import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { OnboardingQuestionsModel } from '../models/OnboardingQuestionsModel'

export const useOnboardingQuestions: ApiQueryHook<
  typeof QUERY_KEY.ONBOARDING_QUESTIONS,
  OnboardingQuestionsModel
> = (queryParams, options = {}) => {
  const [organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.ONBOARDING_QUESTIONS, ...queryParams],
    queryFn: async () => {
      return api.getOnboardingQuestions(organization, {
        ...params
      })
    },
    select: (data) => new OnboardingQuestionsModel(data),
    ...options
  })
}
