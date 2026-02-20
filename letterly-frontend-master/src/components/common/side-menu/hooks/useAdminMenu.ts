import { ADMIN_MENU_LABELS } from 'data/labels'
import { UserCog, GraduationCap, FolderOpen, CreditCard } from 'lucide-react'
import React from 'react'

import { Routes } from 'data/routes'

import { MenuItems } from '../types'
import { useScope } from '@/hooks/useScope'
import { URL_PARAMS } from '@/data/url-params'

export function useAdminMenu(): MenuItems {
  const { currentScope } = useScope()

  const menuItems = [
    // User Management Section
    {
      id: 'user-management',
      icon: React.createElement(UserCog, { height: 12 }),
      label: 'User Management',
      href: '#',
      dropdownElement: [
        {
          id: `${Routes.ADMIN_STUDENTS}`,
          label: ADMIN_MENU_LABELS.STUDENTS,
          href: `${currentScope}${Routes.ADMIN_STUDENTS}`
        },
        {
          id: `${Routes.ADMIN_COACHES}`,
          label: ADMIN_MENU_LABELS.COACHES,
          href: `${currentScope}${Routes.ADMIN_COACHES}`
        },
        {
          id: `${Routes.ADMIN_ALL_USERS}`,
          label: ADMIN_MENU_LABELS.ALL_USERS,
          href: `${currentScope}${Routes.ADMIN_ALL_USERS}`
        }
      ]
    },

    // Academic Management Section
    {
      id: 'academic-management',
      icon: React.createElement(GraduationCap, { height: 12 }),
      label: 'Academic Management',
      href: '#',
      dropdownElement: [
        {
          id: `${Routes.ADMIN_PROGRAM}`,
          label: ADMIN_MENU_LABELS.PROGRAMS,
          href: `${currentScope}${Routes.ADMIN_PROGRAM}`
        },
        {
          id: `${Routes.ADMIN_COURSES}`,
          label: ADMIN_MENU_LABELS.COURSES,
          href: `${currentScope}${Routes.ADMIN_COURSES}`
        },
        {
          id: `${Routes.CLASSES}`,
          label: ADMIN_MENU_LABELS.CLASSES,
          href: `${currentScope}${Routes.CLASSES}`
        },
        // {
        //   id: `${Routes.LESSONS}`,
        //   label: ADMIN_MENU_LABELS.LESSONS,
        //   href: `${currentScope}${Routes.LESSONS}`
        // },
        {
          id: `${Routes.ASSIGNMENTS}`,
          label: ADMIN_MENU_LABELS.ALL_ASSIGNMENTS,
          href: `${currentScope}${Routes.ASSIGNMENTS}`
        },
        {
          id: `${Routes.ACTIVITY_HISTORY}`,
          label: ADMIN_MENU_LABELS.ACTIVITY_HISTORY,
          href: `${currentScope}${Routes.ACTIVITY_HISTORY}`
        },
        {
          id: `${Routes.ACTIVITY_HISTORY}-publish`,
          label: ADMIN_MENU_LABELS.PUBLISH,
          href: `${currentScope}${Routes.ACTIVITY_HISTORY}?${URL_PARAMS.ACTIVE_TAB}=waiting-for-publication`
        }
      ]
    },

    // Content & Resources Section
    {
      id: 'insights-data-management',
      icon: React.createElement(FolderOpen, { height: 12 }),
      label: 'Insights & Data Management',
      href: '#',
      dropdownElement: [
        {
          id: `${Routes.ADMIN_RUBRICS}`,
          label: ADMIN_MENU_LABELS.RUBRICS,
          href: `${currentScope}${Routes.ADMIN_RUBRICS}`
        },
        {
          id: `${Routes.ADMIN_KNOWLEDGE_POINTS}`,
          label: ADMIN_MENU_LABELS.KNOWLEDGE_POINTS,
          href: `${currentScope}${Routes.ADMIN_KNOWLEDGE_POINTS}`
        },
        {
          id: `${Routes.ADMIN_DOCUMENT_TAGS}`,
          label: ADMIN_MENU_LABELS.DOCUMENT_TAGS,
          href: `${currentScope}${Routes.ADMIN_DOCUMENT_TAGS}`
        }
      ]
    },

    // Content & Resources Section
    {
      id: 'billing-management',
      icon: React.createElement(CreditCard, { height: 12 }),
      label: 'Billing Management',
      href: '#',
      dropdownElement: [
        {
          id: `${Routes.ADMIN_BILLING_HISTORY}`,
          label: ADMIN_MENU_LABELS.BILLING_HISTORY,
          href: `${currentScope}${Routes.ADMIN_BILLING_HISTORY}`
        },
        {
          id: `${Routes.ADMIN_PROMO_CODES}`,
          label: ADMIN_MENU_LABELS.PROMO_CODES,
          href: `${currentScope}${Routes.ADMIN_PROMO_CODES}`
        },
        {
          id: `${Routes.ADMIN_SUBSCRIPTION_PLANS}`,
          label: ADMIN_MENU_LABELS.SUBSCRIPTION_PLANS,
          href: `${currentScope}${Routes.ADMIN_SUBSCRIPTION_PLANS}`
        },
        {
          id: `${Routes.ADMIN_USER_SUBSCRIPTIONS}`,
          label: ADMIN_MENU_LABELS.USER_SUBSCRIPTIONS,
          href: `${currentScope}${Routes.ADMIN_USER_SUBSCRIPTIONS}`
        }
      ]
    }
  ]

  return {
    menuItems,
    isPending: false,
    isError: false
  }
}
