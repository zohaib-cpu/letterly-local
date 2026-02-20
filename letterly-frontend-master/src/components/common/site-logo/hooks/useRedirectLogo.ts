import { usePathname } from 'next/navigation'
import { Routes } from '../../../../data/routes'
import { useOrganization } from '../../../../hooks/useOrganization'

export const useRedirectLinkLogo = () => {
  const pathname = usePathname()
  const { organization } = useOrganization()

  if (
    pathname.endsWith(Routes.LOGIN) ||
    pathname.includes(Routes.SIGN_UP) ||
    pathname.includes(Routes.LOST_PASSWORD) ||
    pathname.includes(Routes.RESET_PASSWORD) ||
    pathname.includes(Routes.CONFIRM_ACCOUNT) ||
    pathname.includes(Routes.NEW_PASSWORD)
  ) {
    return `/${organization}${Routes.LOGIN}`
  } else {
    return `${organization}${Routes.ROOT}`
  }
}
