import { usePathname } from 'next/navigation'
import { SCOPES } from '../data/scopes'
import { API_USER_TYPE, USER_TYPE } from '../data/user-type'

export interface UseScopeResult {
  isStudentScope: boolean
  isCoachScope: boolean
  isAdminScope: boolean
  isSuperAdministratorScope: boolean
  isLetterlyAdministratorScope: boolean
  isParentScope: boolean
  currentUserType: keyof typeof API_USER_TYPE
  currentScope: string
}

export const useScope = (): UseScopeResult => {
  const pathname = usePathname()
  const urlSegments = pathname.split('/').filter((segment) => segment !== '')

  let userType: string
  let currentScope: string

  if (urlSegments[0] === 'letterly-administrator') {
    userType = 'LETTERLY_ADMINISTRATOR'
    currentScope = urlSegments[1]
      ? `/letterly-administrator/${urlSegments[1]}`
      : '/letterly-administrator'
  } else if (urlSegments[1] === 'parent') {
    userType = 'PARENT'
    currentScope = '/' + urlSegments.slice(0, 3).join('/')
  } else {
    userType = urlSegments[1] ? urlSegments[1].toUpperCase().replace(/-/g, '_') : ''
    currentScope = '/' + urlSegments.slice(0, 2).join('/')
  }

  return {
    isStudentScope: userType === SCOPES.STUDENT,
    isCoachScope: userType === SCOPES.COACH,
    isParentScope: userType === SCOPES.PARENT,
    isAdminScope: userType === SCOPES.ADMIN,
    isLetterlyAdministratorScope: userType === SCOPES.LETTERLY_ADMINISTRATOR,
    isSuperAdministratorScope: userType === SCOPES.SUPER_ADMIN,
    currentUserType: userType as USER_TYPE,
    currentScope
  }
}
