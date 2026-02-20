import React, { useEffect } from 'react'
import { useDialogContext } from 'components/common/form/dialog-form/dialog-provider'
import Tabs, { TabProps } from 'components/common/tabs/tabs'
import { useOrganization } from '@/hooks/useOrganization'
import { useSubmissionsForAssignment } from '@/services/query/useSubmissionsForAssignment'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingAssignmentDialog } from '@/components/common/view-loading/view-loading-assignment-dialog'
import { StepDraftView } from './step-draft-view'
import { CircleCheckBig, PencilLine } from 'lucide-react'
import { SubmissionDto, KnowledgePointGroupedDto } from '@/services/LetterlyApi'
import { StepFeedbackView } from './step-feedback-view'
import { AssignmentsData } from '../../types'
import { FormDataProvider } from '@/components/common/form/dialog-form/form-data-provider'
import { useKnowledgePointsGlobal } from '@/services/query/useKnowledgePointsGlobal'
import { mergeKnowledgePoints } from '@/components/common/editor/utils/merge-knowledge-points'

const renderTabLabel = (label: string, status: boolean) => (
  <div className="flex items-center gap-2">
    {status ? <CircleCheckBig className="w-4 h-4" /> : <PencilLine className="w-4 h-4" />}
    <div>{label}</div>
  </div>
)

// TODO: temporary condition !== - to check view of StepFeedbackViewCoach
const createFormTabs = (data: any): TabProps[] => {
  if (!data?.rawData) return []
  return data.rawData.toReversed().map((tab: SubmissionDto) => ({
    key: tab.id.toString(),
    id: tab.id.toString(),
    // @ts-expect-error API error
    label: renderTabLabel(tab.submissionType.submissionTypeName, tab.closed),
    content:
      // @ts-expect-error API error
      tab.submissionType.submissionTypeUsageType.submissionTypeUsageName === 'DRAFT' ? (
        <StepDraftView data={tab} />
      ) : (
        <StepFeedbackView data={tab} />
      )
  }))
}

export default function StepTask() {
  const { dialogData, updateDialogData } = useDialogContext<AssignmentsData>()
  const { id, classTopic, class: classData, parentHeaders, knowledgePointsDataFetched } = dialogData
  const { organization } = useOrganization()

  const { data, error, isPending, isFetching } = useSubmissionsForAssignment(
    [
      organization,
      Number(classData?.id || 0),
      classTopic?.id || 0,
      id,
      {},
      {
        headers: parentHeaders
      }
    ],
    {
      refetchOnMount: true
    }
  )

  const {
    data: globalKnowledgePoints,
    isPending: isKnowledgePointsPending,
    isError: isKnowledgePointsError,
    error: knowledgePointsError,
    isSuccess
  } = useKnowledgePointsGlobal([organization])

  useEffect(() => {
    if (isSuccess && !knowledgePointsDataFetched) {
      updateDialogData({
        globalKnowledgePoints: globalKnowledgePoints.rawData as unknown as KnowledgePointGroupedDto,
        mergedGlobalKnowledgePoints: mergeKnowledgePoints(
          globalKnowledgePoints.rawData as unknown as KnowledgePointGroupedDto
        ),
        knowledgePointsDataFetched: true
      })
    }
  }, [isSuccess, knowledgePointsDataFetched, updateDialogData, globalKnowledgePoints])

  if (error || isKnowledgePointsError) return <ViewError error={error || knowledgePointsError} />

  if (isPending || isFetching || isKnowledgePointsPending || !knowledgePointsDataFetched)
    return <ViewLoadingAssignmentDialog />

  if (!data?.rawData) return null

  const formTabs = createFormTabs(data)

  return (
    <FormDataProvider initialData={data.rawData}>
      <Tabs
        tabs={formTabs}
        size="small"
        variant="arrows"
        initialDynamicParamValue={data.initialActiveTab}
      />
    </FormDataProvider>
  )
}
