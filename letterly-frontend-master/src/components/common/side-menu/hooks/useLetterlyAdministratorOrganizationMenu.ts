import { LETTERLY_ADMINISTRATOR_MENU_LABELS } from 'data/labels'
import {
  List,
  FileText,
  Users,
  Text,
  CreditCard,
  Lightbulb,
  Tag,
  ListTodo,
  Library
} from 'lucide-react'
import React from 'react'

import { Routes } from 'data/routes'

import { MenuItems } from '../types'

export function useLetterlyAdministratorOrganizationMenu({
  isOrganizationSelected,
  currentScope
}: {
  isOrganizationSelected: boolean
  currentScope: string
  organization: string
}): MenuItems {
  return isOrganizationSelected
    ? {
        menuItems: [
          {
            id: Routes.USERS,
            icon: React.createElement(Users, { height: 12 }),
            label: LETTERLY_ADMINISTRATOR_MENU_LABELS.USERS,
            href: `#`,
            dropdownElement: [
              {
                id: `${Routes.LETTERLY_ADMINISTRATOR_COACHES}`,
                label: LETTERLY_ADMINISTRATOR_MENU_LABELS.COACHES,
                href: `${currentScope}${Routes.LETTERLY_ADMINISTRATOR_COACHES}`
              },
              {
                id: `${Routes.LETTERLY_ADMINISTRATOR_STUDENTS}`,
                label: LETTERLY_ADMINISTRATOR_MENU_LABELS.STUDENTS,
                href: `${currentScope}${Routes.LETTERLY_ADMINISTRATOR_STUDENTS}`
              },
              {
                id: `${Routes.LETTERLY_ADMINISTRATOR_ALL_USERS}`,
                label: LETTERLY_ADMINISTRATOR_MENU_LABELS.ALL_USERS,
                href: `${currentScope}${Routes.LETTERLY_ADMINISTRATOR_ALL_USERS}`
              }
            ]
          },
          {
            id: Routes.CLASSES,
            icon: React.createElement(List, { height: 12 }),
            label: LETTERLY_ADMINISTRATOR_MENU_LABELS.CLASSES,
            href: `${currentScope}${Routes.CLASSES}`
          },
          {
            id: Routes.LESSONS,
            icon: React.createElement(List, { height: 12 }),
            label: LETTERLY_ADMINISTRATOR_MENU_LABELS.LESSONS,
            href: `${currentScope}${Routes.LESSONS}`
          },
          {
            id: Routes.ASSIGNMENTS,
            icon: React.createElement(FileText, { height: 12 }),
            label: LETTERLY_ADMINISTRATOR_MENU_LABELS.ASSIGNMENTS,
            href: `#`,
            dropdownElement: [
              {
                id: `${Routes.ASSIGNMENTS}-all`,
                label: LETTERLY_ADMINISTRATOR_MENU_LABELS.ALL_ASSIGNMENTS,
                href: `${currentScope}${Routes.ASSIGNMENTS}`
              },
              {
                id: Routes.ACTIVITY_HISTORY,
                label: LETTERLY_ADMINISTRATOR_MENU_LABELS.ACTIVITY_HISTORY,
                href: `${currentScope}${Routes.ACTIVITY_HISTORY}`
              }
            ]
          },
          {
            id: Routes.LETTERLY_ADMINISTRATOR_RUBRICS,
            icon: React.createElement(Text, { height: 12 }),
            label: LETTERLY_ADMINISTRATOR_MENU_LABELS.RUBRICS,
            href: `${currentScope}${Routes.LETTERLY_ADMINISTRATOR_RUBRICS}`
          },
          {
            id: Routes.LETTERLY_ADMINISTRATOR_BILLING_HISTORY,
            icon: React.createElement(CreditCard, { height: 12 }),
            label: LETTERLY_ADMINISTRATOR_MENU_LABELS.BILLING_HISTORY,
            href: `${currentScope}${Routes.LETTERLY_ADMINISTRATOR_BILLING_HISTORY}`
          },
          {
            id: Routes.LETTERLY_ADMINISTRATOR_DOCUMENT_TAGS,
            icon: React.createElement(Text, { height: 12 }),
            label: LETTERLY_ADMINISTRATOR_MENU_LABELS.DOCUMENT_TAGS,
            href: `${currentScope}${Routes.LETTERLY_ADMINISTRATOR_DOCUMENT_TAGS}`
          },
          {
            id: Routes.LETTERLY_ADMINISTRATOR_PROMO_CODES,
            icon: React.createElement(Tag, { height: 12 }),
            label: LETTERLY_ADMINISTRATOR_MENU_LABELS.PROMO_CODES,
            href: `${currentScope}${Routes.LETTERLY_ADMINISTRATOR_PROMO_CODES}`
          },
          {
            id: Routes.LETTERLY_ADMINISTRATOR_KNOWLEDGE_POINTS,
            icon: React.createElement(Lightbulb, { height: 12 }),
            label: LETTERLY_ADMINISTRATOR_MENU_LABELS.KNOWLEDGE_POINTS,
            href: `${currentScope}${Routes.LETTERLY_ADMINISTRATOR_KNOWLEDGE_POINTS}`
          },
          {
            id: Routes.LETTERLY_ADMINISTRATOR_PROGRAM,
            icon: React.createElement(ListTodo, { height: 12 }),
            label: LETTERLY_ADMINISTRATOR_MENU_LABELS.PROGRAM,
            href: `${currentScope}${Routes.LETTERLY_ADMINISTRATOR_PROGRAM}`
          },
          {
            id: Routes.LETTERLY_ADMINISTRATOR_COURSES,
            icon: React.createElement(Library, { height: 12 }),
            label: LETTERLY_ADMINISTRATOR_MENU_LABELS.COURSES,
            href: `${currentScope}${Routes.LETTERLY_ADMINISTRATOR_COURSES}`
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
