import { Params } from 'next/dist/shared/lib/router/utils/route-matcher'
import React from 'react'

import { USER_TYPE } from 'data/user-type'
import { ClassDto } from 'services/LetterlyApi'

export type MenuItems = {
  menuItems: MenuElementProps[]
  isPending: boolean
  isError: boolean
}

export type MenuElementProps = {
  id: string
  label: string
  icon: React.ReactNode
  href?: string
  dropdownElement?: MenuDropdownElementProps[]
  metadata?: {
    onInteraction?: () => void
    [key: string]: any
  }
}

export type MenuDropdownElementProps = {
  id?: string
  label?: string
  href?: string
  badge?: Pick<ClassDto, 'closed' & 'active'>
  description?: string
  component?: React.ReactNode
}

export type MenuParams = {
  menuType: USER_TYPE
  params: Params
}
