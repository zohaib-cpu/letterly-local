import { Routes } from '../data/routes'
import { useMemo } from 'react'
import { URL_PARAMS } from '../data/url-params'
import { slugify } from '../utils/slugify'

interface NavigationParams {
  title?: string
  id?: string | number
  organization: string
  isStudentScope?: boolean
  isCoachScope?: boolean
  type?: string
}

export const generateUrlParams = ({
  type,
  title = '',
  id = '',
  isStudentScope = false,
  isCoachScope = false
}: NavigationParams): URLSearchParams => {
  if (!type) return new URLSearchParams()

  if (isStudentScope || isCoachScope) {
    return new URLSearchParams({
      ...(type == 'assignment' && {
        [URL_PARAMS.PAGE]: '1',
        [URL_PARAMS.SEARCH]: title,
        [URL_PARAMS.ASSIGNMENT_ID]: id.toString()
      }),
      ...(type == 'class' && {
        [URL_PARAMS.CLASS_ID]: id.toString()
      })
    })
  }

  return new URLSearchParams()
}

export const generateNavigationLink = ({
  organization,
  id,
  type,
  title = '',
  isStudentScope = false,
  isCoachScope = false
}: NavigationParams): string => {
  const params = generateUrlParams({ organization, type, id, title, isStudentScope, isCoachScope })

  if (isStudentScope) {
    return type === 'class'
      ? `/${organization}${Routes.STUDENT_CLASSROOM}/${slugify(title)}?${params}`
      : `/${organization}${Routes.STUDENT_ASSIGNMENTS}?${params}`
  }

  if (isCoachScope) {
    return type === 'class'
      ? `/${organization}${Routes.COACH_CLASSROOM_GUIDES}/${slugify(title)}?${params}`
      : `/${organization}${Routes.COACH_DASHBOARD}?${params}`
  }

  return '#'
}

interface NavigationConfig {
  title?: string
  id?: string | number
  organization: string
  isStudentScope?: boolean
  isCoachScope?: boolean
  type?: string
}

export const useRedirectLink = ({
  title,
  id,
  organization,
  isStudentScope = false,
  isCoachScope = false,
  type
}: NavigationConfig) => {
  const link = useMemo(
    () =>
      generateNavigationLink({
        title,
        id,
        organization,
        isStudentScope,
        isCoachScope,
        type
      }),
    [title, id, organization, isStudentScope, isCoachScope, type]
  )

  return {
    link
  }
}
