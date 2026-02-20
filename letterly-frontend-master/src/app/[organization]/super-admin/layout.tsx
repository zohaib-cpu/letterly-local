import SharedScopeLayout, {
  SharedLayoutProps
} from '@/components/pages/shared/shared-scope-layout/shared-scope-layout'
import React from 'react'

export default function SuperAdminLayout({ children, params }: Readonly<SharedLayoutProps>) {
  return (
    <SharedScopeLayout menuType="SUPER_ADMIN" params={params}>
      {children}
    </SharedScopeLayout>
  )
}
