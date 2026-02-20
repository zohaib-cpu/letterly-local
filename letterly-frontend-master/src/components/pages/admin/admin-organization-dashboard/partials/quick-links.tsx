'use client'

import { QuickLink } from './quick-link'
import { useScope } from '@/hooks/useScope'
import { Routes } from '@/data/routes'
import { ADMIN_MENU_LABELS } from '@/data/labels'

export const QuickLinks = () => {
  const { currentScope } = useScope()

  const QUICK_LINKS_CONFIG = [
    {
      label: ADMIN_MENU_LABELS.RUBRICS,
      href: `${currentScope}${Routes.ADMIN_RUBRICS}`
    },
    {
      label: 'Organization Settings',
      href: `${currentScope}${Routes.ADMIN_ORGANIZATION_SETTINGS}`
    },
    {
      label: 'User Management',
      href: `${currentScope}${Routes.ADMIN_ALL_USERS}`
    },
    {
      label: 'Tags Management',
      href: `${currentScope}${Routes.ADMIN_DOCUMENT_TAGS}`
    },
    {
      label: 'Knowledge Points',
      href: `${currentScope}${Routes.ADMIN_KNOWLEDGE_POINTS}`
    },
    {
      label: 'Activity History',
      href: `${currentScope}${Routes.ACTIVITY_HISTORY}`
    },
    {
      label: 'Billing history',
      href: `${currentScope}${Routes.ADMIN_BILLING_HISTORY}`
    }
  ]

  return (
    <section className="mt-4 flex gap-4 flex-wrap">
      {QUICK_LINKS_CONFIG.map((link, index) => (
        <QuickLink key={index} href={link.href} title={link.label} />
      ))}
    </section>
  )
}
