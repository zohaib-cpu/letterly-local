'use client'

import React from 'react'
import Tabs from '@/components/common/tabs/tabs'
import { TabCoaches } from '@/components/pages/admin/admin-organization-coaches/partials/tab-coaches/tab-coaches'
import { TabCoachStudents } from './partials/tab-coach-students/tab-coach-students'
import { URL_PARAMS } from '@/data/url-params'
import { TABS_IDS } from './consts'

export const AdminOrganizationCoaches = () => {
  const tabsData = [
    {
      label: 'Coaches',
      id: TABS_IDS.COACHES,
      content: <TabCoaches />
    },
    {
      label: 'Coach Students',
      id: TABS_IDS.COACH_STUDENTS,
      content: <TabCoachStudents />
    }
  ]

  return (
    <Tabs
      tabs={tabsData}
      paramName={URL_PARAMS.ACTIVE_TAB}
      paramsToKeep={[URL_PARAMS.ACTIVE_TAB]}
    />
  )
}
