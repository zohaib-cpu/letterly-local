import React from 'react'
import SharedScopeLayout, {
  SharedLayoutProps
} from '../../../components/pages/shared/shared-scope-layout/shared-scope-layout'

export default async function LetterlyAdminLayout({
  children,
  params
}: Readonly<SharedLayoutProps>) {
  return (
    <SharedScopeLayout menuType="LETTERLY_ADMINISTRATOR" params={params}>
      {children}
    </SharedScopeLayout>
  )
}
