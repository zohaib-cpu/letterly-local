import Tabs from '../../../../../common/tabs/tabs'
import { ViewError } from '../../../../../common/view-error/view-error'
import { ViewLoadingTable } from '../../../../../common/view-loading/view-loading-table'
import { ViewLoadingTabs } from '../../../../../common/view-loading/view-loading-tabs'
import { useClassId } from '../../../../../../hooks/useClassId'
import { useOrganization } from '../../../../../../hooks/useOrganization'
import React, { useMemo } from 'react'
import { URL_PARAMS } from '../../../../../../data/url-params'
import { useCoachClassTopic } from '../../../../../../services/query/useCoachClassTopic'
import { TabClasstopic } from '@/components/pages/coach/coach-class/partials/tabs-classtopic/partials/tab-classtopic'

interface ClassTopic {
  id: number
  title: string
}

export const TabsClassTopics: React.FC = () => {
  const { organization } = useOrganization()
  const { classId } = useClassId()
  const { data, error, isPending } = useCoachClassTopic([organization, classId, { take: 20 }])

  const memoizedTabsData = useMemo(() => {
    if (!data?.rawData) return []
    return data.rawData.map((tab: ClassTopic) => ({
      key: tab.id.toString(),
      id: tab.id.toString(),
      label: tab.title,
      content: <TabClasstopic organization={organization} classTopicId={tab.id} classId={classId} />
    }))
  }, [data?.rawData, organization, classId])

  if (isPending) {
    return (
      <ViewLoadingTabs>
        <ViewLoadingTable />
      </ViewLoadingTabs>
    )
  }

  if (error) {
    return <ViewError error={error} />
  }

  return (
    <Tabs
      variant="arrows"
      tabs={memoizedTabsData}
      paramName={URL_PARAMS.CLASS_TOPIC_ID}
      className="mt-6"
    />
  )
}
