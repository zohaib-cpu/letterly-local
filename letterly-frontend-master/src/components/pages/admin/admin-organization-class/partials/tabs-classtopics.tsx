import Tabs from '../../../../common/tabs/tabs'
import React from 'react'
import { DialogLessonCreate } from '../../../../common/admin-lesson-dialog/dialog-lesson-create'
import { ClassTopicDto } from '../../../../../services/LetterlyApi'
import { useClassTopics } from '../../../../../services/query/useClassTopics'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { useClassId } from '../../../../../hooks/useClassId'
import { ViewError } from '../../../../common/view-error/view-error'
import { ViewLoadingTabs } from '../../../../common/view-loading/view-loading-tabs'
import { URL_PARAMS } from '@/data/url-params'
import { ClassTopic } from '@/components/pages/admin/admin-organization-class/partials/class-topic'

export const TabsClassTopics: React.FC = () => {
  const { organization } = useOrganization()
  const { classId } = useClassId()
  const { data, isPending, isError, error } = useClassTopics([
    organization,
    classId,
    {
      take: 20
    }
  ])

  const mapTabsData = (rawData: ClassTopicDto[]) => {
    return (
      rawData?.map((tab) => ({
        key: tab.id.toString(),
        id: tab.id.toString(),
        label: tab.title,
        content: <ClassTopic tab={tab} />
      })) || []
    )
  }

  const tabsData = data?.rawData ? mapTabsData(data.rawData) : []

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <div className="mt-6 space-y-3">
      <div className="flex">
        <DialogLessonCreate />
      </div>
      {isPending ? (
        <ViewLoadingTabs />
      ) : (
        <Tabs
          className="min-w-full"
          variant="arrows"
          tabs={tabsData}
          paramName={URL_PARAMS.CLASS_TOPIC_ID}
        />
      )}
    </div>
  )
}
