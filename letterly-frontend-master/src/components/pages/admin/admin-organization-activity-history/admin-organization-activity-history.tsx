'use client'

import Tabs from '@/components/common/tabs/tabs'
import { TabAllAssignments } from '@/components/pages/admin/admin-organization-activity-history/partials/tab-all-assignments/tab-all-assignments'
import { TabWaitingForPublication } from '@/components/pages/admin/admin-organization-activity-history/partials/tab-waiting-for-publication/tab-waiting-for-publication'
import { URL_PARAMS } from '@/data/url-params'
import { TABS_IDS } from './consts'

export const AdminOrganizationActivityHistory = () => {
  const tabsData = [
    {
      label: 'All Assignments',
      id: TABS_IDS.ALL_ASSIGNMENTS,
      content: <TabAllAssignments />
    },
    {
      label: 'Waiting for publication',
      id: TABS_IDS.WAITING_FOR_PUBLICATION,
      content: <TabWaitingForPublication />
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
