import React from 'react'
import SharedScopeLayout, {
  SharedLayoutProps
} from '../../../components/pages/shared/shared-scope-layout/shared-scope-layout'
import { ViralLoopsScript } from '@/components/common/viral-loops/viral-loops-script'

export default function StudentLayout({ children, params }: Readonly<SharedLayoutProps>) {
  return (
    <>
      <ViralLoopsScript />
      <SharedScopeLayout menuType="STUDENT" params={params}>
        {children}
      </SharedScopeLayout>
    </>
  )
}
