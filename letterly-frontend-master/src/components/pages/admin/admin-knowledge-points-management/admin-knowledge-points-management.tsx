'use client'

import Banner from '@/components/common/banner/banner'
import { URL_PARAMS } from '@/data/url-params'
import Tabs from '@/components/common/tabs/tabs'
import { TABS_IDS } from './consts'
import {
  KnowledgePointClassificationsTab,
  KnowledgePointOwnersTab,
  KnowledgePointsTab
} from './partials'

const tabsData = [
  {
    label: 'Classifications',
    id: TABS_IDS.KP_CLASSIFICATIONS,
    content: <KnowledgePointClassificationsTab />
  },
  {
    label: 'Knowledge Points',
    id: TABS_IDS.KP,
    content: <KnowledgePointsTab />
  },
  {
    label: 'Knowledge Points Owners',
    id: TABS_IDS.KP_OWNERS,
    content: <KnowledgePointOwnersTab />
  }
]

export const AdminKnowledgePointsManagement = () => {
  return (
    <div className="flex flex-col space-y-4">
      <Banner title="Knowledge Points Management" />
      <Tabs
        tabs={tabsData}
        paramName={URL_PARAMS.ACTIVE_TAB}
        paramsToKeep={[URL_PARAMS.ACTIVE_TAB]}
        className="space-y-6"
      />
    </div>
  )
}
