import React from 'react'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import Tabs, { TabProps } from '@/components/common/tabs/tabs'
import { useOrganization } from '@/hooks/useOrganization'
import { useSubmissionsForAssignment } from '@/services/query/useSubmissionsForAssignment'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingAssignmentDialog } from '@/components/common/view-loading/view-loading-assignment-dialog'
import { CircleCheckBig, PencilLine } from 'lucide-react'
import { SubmissionDto } from '@/services/LetterlyApi'
import { VideoAssignmentsData } from '@/components/common/student-assignments-dialogs/types'
import { StepVideoReportCoach } from './step-video-report-coach'

const renderTabLabel = (label: string, status: boolean) => (
  <div className="flex items-center gap-2">
    {status ? <CircleCheckBig className="w-4 h-4" /> : <PencilLine className="w-4 h-4" />}
    <div>{label}</div>
  </div>
)

const createFormTabs = (data: any): TabProps[] => {
  if (!data?.rawData) return []

  // For coach view, only show DRAFT submissions (DRAFT1, DRAFT2, etc.)
  // This is simpler and more intuitive for coaches
  const tabs = data.rawData
    .toReversed()
    .map((tab: SubmissionDto) => {
      const submissionType = tab.submissionType as any
      const isDraft = submissionType?.submissionTypeUsageType?.submissionTypeUsageName === 'DRAFT'
      const round = submissionType?.round || 1

      // Only show DRAFT submissions for coach
      if (!isDraft) return null

      const label = `Draft ${round}`

      return {
        key: tab.id.toString(),
        id: tab.id.toString(),
        label: renderTabLabel(label, tab.closed),
        content: <StepVideoReportCoach data={tab} isFeedback={false} />
      }
    })
    .filter(Boolean) // Remove null entries

  return tabs
}

export default function StepVideoMultiRound() {
  const { dialogData } = useDialogContext<VideoAssignmentsData>()
  const { id, classTopic, class: classData, parentHeaders, assignmentStatus } = dialogData
  const { organization } = useOrganization()

  // Get student ID from assignment status - but use the authenticated user ID instead
  // The assignment data might have stale student ID, so we should use the current authenticated user
  const studentId = assignmentStatus?.user?.id || 0

  // Use the dialog ID directly, just like the student view does
  const assignmentId = id

  const { data, error, isPending, isFetching } = useSubmissionsForAssignment(
    [
      organization, // 1st: organization
      Number(classData?.id || 0), // 2nd: classId
      classTopic?.id || 0, // 3rd: classTopicId
      assignmentId, // 4th: assignmentId
      { studentId: studentId || 0 }, // 5th: query - use the actual student ID from assignment data
      {
        // 6th: params
        headers: parentHeaders
      }
    ],
    {
      refetchOnMount: true
    }
  )

  if (error) {
    // Check if it's an assignment not found error
    if (
      error instanceof Error &&
      error.message?.includes('Assignment with ID') &&
      error.message?.includes('not found')
    ) {
      return (
        <ViewError
          error={
            new Error(
              `Assignment with ID ${assignmentId} not found. This assignment may have been deleted or the data is corrupted. Please refresh the page and try again.`
            )
          }
        />
      )
    }
    return <ViewError error={error} />
  }

  if (isPending || isFetching) return <ViewLoadingAssignmentDialog />

  if (!data?.rawData) return null

  const formTabs = createFormTabs(data)

  return (
    <Tabs
      tabs={formTabs}
      size="small"
      variant="arrows"
      initialDynamicParamValue={data.initialActiveTab}
    />
  )
}
