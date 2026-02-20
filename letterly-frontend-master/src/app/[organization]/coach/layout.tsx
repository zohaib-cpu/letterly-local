import React from 'react'
import SharedScopeLayout, {
  SharedLayoutProps
} from '../../../components/pages/shared/shared-scope-layout/shared-scope-layout'

export default function CoachLayout({ children, params }: Readonly<SharedLayoutProps>) {
  return (
    <SharedScopeLayout menuType="COACH" params={params}>
      {children}
    </SharedScopeLayout>
  )
}
