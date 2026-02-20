'use client'

import { useState, useCallback, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Option } from '@/components/common/form/components/form-select'
import { UrlParam, urlParamsHelper } from '@/utils/url-param-helper'
import { URL_PARAMS } from '@/data/url-params'

export function useCoachState() {
  const [selectedCoach, setSelectedCoach] = useState<Option | undefined>(undefined)
  const [initialCoachId, setInitialCoachId] = useState<string | undefined>(undefined)

  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    const idFromQuery = searchParams.get(URL_PARAMS.COACH_ID)

    if (idFromQuery) {
      setInitialCoachId(idFromQuery)
    }
  }, [searchParams])

  const syncCoachWithOptions = useCallback(
    (coachOptions: Option[]) => {
      if (initialCoachId && coachOptions.length > 0 && !selectedCoach) {
        const matchingOption = coachOptions.find(
          (option) =>
            String(option.id) === initialCoachId || String(option.value) === initialCoachId
        )

        if (matchingOption) {
          setSelectedCoach(matchingOption)
        }
      }
    },
    [initialCoachId, selectedCoach]
  )

  const handleCoachSelect = useCallback(
    (coach: Option | undefined) => {
      setSelectedCoach(coach)

      if (coach && coach.id) {
        const params: UrlParam[] = [{ name: URL_PARAMS.COACH_ID, value: String(coach.id) }]

        urlParamsHelper.updateUrl(params, router, true, { scroll: false })
      } else {
        const params: UrlParam[] = [{ name: URL_PARAMS.COACH_ID, value: '' }]

        urlParamsHelper.removeParams(params, router, { scroll: false })
      }
    },
    [router]
  )

  const clearCoach = useCallback(() => {
    setSelectedCoach(undefined)
    setInitialCoachId(undefined)

    const params: UrlParam[] = [{ name: URL_PARAMS.COACH_ID, value: '' }]

    urlParamsHelper.removeParams(params, router, { scroll: false })
  }, [router])

  useEffect(() => {
    const idFromQuery = searchParams.get(URL_PARAMS.COACH_ID)

    if (!idFromQuery && initialCoachId) {
      setInitialCoachId(undefined)
    }
  }, [searchParams, initialCoachId])

  return {
    selectedCoach,
    initialCoachId,
    handleCoachSelect,
    clearCoach,
    setSelectedCoach,
    syncCoachWithOptions
  }
}
