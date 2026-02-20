import React from 'react'
import SharedScopeLayout, {
  SharedLayoutProps
} from '../../../components/pages/shared/shared-scope-layout/shared-scope-layout'
import { ParentChildrenControlProvider } from '../../../context/parent-children-provider'
import { Routes } from '../../../data/routes'
import { ViralLoopsScript } from '@/components/common/viral-loops/viral-loops-script'

export default async function ParentLayout({ children, params }: Readonly<SharedLayoutProps>) {
  return (
    <>
      <ViralLoopsScript />
      <ParentChildrenControlProvider
        baseParentPath={`/${params.organization}${Routes.PARENT_DASHBOARD}`}
      >
        <SharedScopeLayout menuType="PARENT" params={params}>
          {children}
        </SharedScopeLayout>
      </ParentChildrenControlProvider>
    </>
  )
}
