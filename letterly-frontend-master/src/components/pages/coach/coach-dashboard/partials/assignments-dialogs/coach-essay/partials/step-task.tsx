import React from 'react'
import { useDialogContext } from 'components/common/form/dialog-form/dialog-provider'
import Tabs, { TabProps } from 'components/common/tabs/tabs'
import { useOrganization } from '@/hooks/useOrganization'
import { useSubmissionsForAssignment } from '@/services/query/useSubmissionsForAssignment'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingAssignmentDialog } from '@/components/common/view-loading/view-loading-assignment-dialog'
import { AssignmentsData } from '../../types'
import { StepDraftView } from './step-draft-view'
import { CircleCheckBig, PencilLine } from 'lucide-react'
import { SubmissionDto } from '@/services/LetterlyApi'
import { StepFeedbackView } from './step-feedback-view'
import { FormDataProvider } from '@/components/common/form/dialog-form/form-data-provider'

const renderTabLabel = (label: string, status: boolean, isInProgress: boolean = false) => (
  <div className="flex items-center gap-2">
    {status ? <CircleCheckBig className="w-4 h-4" /> : <PencilLine className="w-4 h-4" />}
    <div className="flex flex-col">
      <span>{label}</span>
      {isInProgress && <span className="text-xs text-orange-600 font-medium">In Progress</span>}
    </div>
  </div>
)

const createFormTabs = (data: any): TabProps[] => {
  if (!data?.rawData) return []
  return data.rawData.toReversed().map((tab: SubmissionDto) => {
    // @ts-expect-error API error
    const isDraft = tab.submissionType.submissionTypeUsageType.submissionTypeUsageName === 'DRAFT'
    const isInProgress = isDraft && !tab.closed

    return {
      key: tab.id.toString(),
      id: tab.id.toString(),
      // @ts-expect-error -- api type issue
      label: renderTabLabel(tab.submissionType.submissionTypeName, tab.closed, isInProgress),
      content: isDraft ? <StepDraftView data={tab} /> : <StepFeedbackView data={tab} />
    }
  })
}

export default function StepTask() {
  const { dialogData } = useDialogContext<AssignmentsData>()
  const { id, classTopic, class: classData, assignmentStatus } = dialogData
  const { user } = assignmentStatus
  const { organization } = useOrganization()

  // TODO: classData.id! - wg mnie cos nie tak w typach to musi byc zawsze zwracane ew. mozemy uzyc
  const { data, error, isPending, isFetching } = useSubmissionsForAssignment(
    [
      organization,
      classData.id || 0,
      classTopic.id,
      id,
      {
        studentId: user.id
      }
    ],
    {
      refetchOnMount: true,
      enabled: Boolean(classData?.id)
    }
  )

  if (error) return <ViewError error={error} />
  if (isPending || isFetching) return <ViewLoadingAssignmentDialog />
  if (!data?.rawData) return null

  const initialActiveId = data.rawData.length > 0 ? data.rawData[0].id.toString() : undefined
  const formTabs = createFormTabs(data)

  return (
    <FormDataProvider initialData={data.rawData}>
      <Tabs
        tabs={formTabs}
        size="small"
        variant="arrows"
        initialDynamicParamValue={initialActiveId}
        className="flex flex-col flex-grow"
        tabContentClassName="flex flex-grow"
      />
    </FormDataProvider>
  )
}
