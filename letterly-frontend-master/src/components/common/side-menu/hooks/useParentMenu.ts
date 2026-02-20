import { PARENT_MENU_LABELS } from 'data/labels'
import { List } from 'lucide-react'
import React from 'react'

import { Routes } from 'data/routes'
import { useOrganization } from '../../../../hooks/useOrganization'

import { MenuItems } from '../types'

export function useParentMenu({ isStudentSelected }: { isStudentSelected: boolean }): MenuItems {
  const { organization } = useOrganization()

  return !isStudentSelected
    ? {
        menuItems: [
          {
            id: `${Routes.PARENT_PROFILE}_students`,
            icon: React.createElement(List, { height: 12 }),
            label: PARENT_MENU_LABELS.ENROLL_IN_COURSE,
            href: `/${organization}${Routes.PARENT_PROFILE}?activeTab=students`
          },
          {
            id: `${Routes.PARENT_PROFILE}_billing`,
            icon: React.createElement(List, { height: 12 }),
            label: PARENT_MENU_LABELS.BILLING,
            href: `/${organization}${Routes.PARENT_PROFILE}?activeTab=billing`
          },
          {
            id: `${Routes.PARENT_PROFILE}_referrals`,
            icon: React.createElement(List, { height: 12 }),
            label: PARENT_MENU_LABELS.REFERRALS,
            href: `/${organization}${Routes.PARENT_PROFILE}?activeTab=referrals`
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
