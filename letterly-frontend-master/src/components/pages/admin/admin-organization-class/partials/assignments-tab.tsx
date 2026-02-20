import React from 'react'
import { ClassTopicDto } from '@/services/LetterlyApi'
import { useClassTopics } from '@/services/query/useClassTopics'
import { useOrganization } from '@/hooks/useOrganization'
import { useClassId } from '@/hooks/useClassId'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingTabs } from '@/components/common/view-loading/view-loading-tabs'
import { URL_PARAMS } from '@/data/url-params'
import { ClassTopic } from '@/components/pages/admin/admin-organization-class/partials/class-topic'
import Tabs from '@/components/common/tabs/tabs'
import { DialogLessonCreate } from '@/components/common/admin-lesson-dialog/dialog-lesson-create'

export const AssignmentsTab: React.FC = () => {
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
    <div className="space-y-3">
      {isPending ? (
        <ViewLoadingTabs />
      ) : tabsData.length === 0 ? (
        <div className="flex items-center justify-between rounded-md border p-6 bg-white">
          <div>
            <div className="text-lg font-medium">No lessons yet</div>
            <div className="text-sm text-muted-foreground">
              Create a lesson to start adding assignments to this class.
            </div>
          </div>
          <DialogLessonCreate />
        </div>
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
