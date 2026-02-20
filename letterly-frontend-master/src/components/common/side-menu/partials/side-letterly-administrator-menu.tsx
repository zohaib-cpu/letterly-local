import { MenuSkeletonLoader } from 'components/common/side-menu/partials/menu-skeleton-loader'

import MenuElements from 'components/common/side-menu/partials/menu-elements'
import { useOrganization } from '../../../../hooks/useOrganization'
import { useScope } from '../../../../hooks/useScope'
import { useLetterlyAdministratorOrganizationMenu } from '../hooks/useLetterlyAdministratorOrganizationMenu'
import { useLetterlyAdministratorMenu } from '../hooks/useLetterlyAdministratorMenu'

export default function SideLetterlyAdministratorMenu() {
  const { organization } = useOrganization()
  const { currentScope } = useScope()

  const isOrganizationSelected = !!organization
  const { menuItems: adminItems, isPending: isAdminMenuPending } = useLetterlyAdministratorMenu({
    isOrganizationSelected
  })

  const { menuItems: adminOrganizationItems, isPending: isAdminOrganizationMenuPending } =
    useLetterlyAdministratorOrganizationMenu({
      isOrganizationSelected,
      currentScope,
      organization
    })

  const isPending = isOrganizationSelected ? isAdminOrganizationMenuPending : isAdminMenuPending

  if (isPending) {
    return <MenuSkeletonLoader />
  }

  const menuItems = isOrganizationSelected ? adminOrganizationItems : adminItems

  return <MenuElements data={menuItems} />
}
