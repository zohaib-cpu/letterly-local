import Tabs from '@/components/common/tabs/tabs'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { ViewLoadingTabs } from '@/components/common/view-loading/view-loading-tabs'
import { useParentChildDetails } from '../../../../../hooks/useParentChildDetails'
import { useClassId } from '@/hooks/useClassId'
import { useOrganization } from '@/hooks/useOrganization'
import { CircleCheckBig, PencilLine } from 'lucide-react'
import React, { useMemo } from 'react'
import { useStudentClassTopics } from '@/services/query/useStudentClassTopics'
import { URL_PARAMS } from '../../../../../data/url-params'
import { ClassTopicTab } from '@/components/pages/student/student-class/partials/class-topic'

interface ClassTopic {
  id: number
  title: string
  closed: boolean
}

const renderTabLabel = (label: string, status: boolean) => (
  <div className="flex items-center gap-2">
    {status ? <CircleCheckBig className="w-4 h-4" /> : <PencilLine className="w-4 h-4" />}
    <div>{label}</div>
  </div>
)

export const TabsClassTopics: React.FC = () => {
  const { organization } = useOrganization()
  const { parentHeaders } = useParentChildDetails()
  const { classId } = useClassId()
  const { data, error, isPending } = useStudentClassTopics([
    organization,
    classId,
    {
      take: 20
    },
    { headers: parentHeaders }
  ])

  const memoizedTabsData = useMemo(() => {
    if (!data?.rawData) return []
    return data.rawData.map((tab: ClassTopic) => ({
      key: tab.id.toString(),
      id: tab.id.toString(),
      label: renderTabLabel(tab.title, tab.closed),
      content: (
        <ClassTopicTab
          classTopicId={tab.id}
          classId={classId}
          organization={organization}
          parentHeaders={parentHeaders}
        />
      )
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
      tabs={memoizedTabsData}
      paramName={URL_PARAMS.CLASS_TOPIC_ID}
      paramsToKeep={[URL_PARAMS.CLASS_TOPIC_ID, URL_PARAMS.CLASS_ID]}
      variant="arrows"
    />
  )
}
