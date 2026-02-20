import { LETTERLY_ADMINISTRATOR_MENU_LABELS } from 'data/labels'
import { List } from 'lucide-react'
import React from 'react'

import { Routes } from 'data/routes'

import { MenuItems } from '../types'

export function useLetterlyAdministratorMenu({
  isOrganizationSelected
}: {
  isOrganizationSelected: boolean
}): MenuItems {
  return !isOrganizationSelected
    ? {
        menuItems: [
          {
            id: Routes.LETTERLY_ADMINISTRATOR_DASHBOARD,
            icon: React.createElement(List, { height: 12 }),
            label: LETTERLY_ADMINISTRATOR_MENU_LABELS.DASHBOARD,
            href: Routes.LETTERLY_ADMINISTRATOR_DASHBOARD
          },
          {
            id: Routes.LETTERLY_ADMINISTRATOR_ORGANIZATIONS,
            icon: React.createElement(List, { height: 12 }),
            label: LETTERLY_ADMINISTRATOR_MENU_LABELS.ORGANIZATIONS,
            href: Routes.LETTERLY_ADMINISTRATOR_ORGANIZATIONS
          },
          {
            id: Routes.LETTERLY_ADMINISTRATOR_USERS,
            icon: React.createElement(List, { height: 12 }),
            label: LETTERLY_ADMINISTRATOR_MENU_LABELS.USERS,
            href: Routes.LETTERLY_ADMINISTRATOR_USERS
          },
          {
            id: Routes.LETTERLY_ADMINISTRATOR_LOGGING,
            icon: React.createElement(List, { height: 12 }),
            label: LETTERLY_ADMINISTRATOR_MENU_LABELS.LOGGING,
            href: Routes.LETTERLY_ADMINISTRATOR_LOGGING
          }
        ],
        isPending: false,
        isError: false
      }
    : {
        menuItems: [],
        isError: false,
        isPending: false
      }
}
