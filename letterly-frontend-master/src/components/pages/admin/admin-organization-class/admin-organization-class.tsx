'use client'

import React from 'react'
import { TabsMain } from './partials/tabs-main'
import { BannerClassroom } from './partials/banner-classroom'
import { HighlightedAssignmentsProvider } from '@/context/highlighted-assignments-provider'

export const AdminOrganizationClass: React.FC = () => {
  return (
    <HighlightedAssignmentsProvider>
      <BannerClassroom />
      <TabsMain />
    </HighlightedAssignmentsProvider>
  )
}
