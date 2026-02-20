import SharedScopeLayout from '@/components/pages/shared/shared-scope-layout/shared-scope-layout'
import React from 'react'

export default function AdminLayout({ children, params }: any) {
  return (
    <SharedScopeLayout menuType="ADMIN" params={params}>
      {children}
    </SharedScopeLayout>
  )
}
