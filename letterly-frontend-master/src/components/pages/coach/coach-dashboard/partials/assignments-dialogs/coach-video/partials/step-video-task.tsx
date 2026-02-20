import React from 'react'
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { VideoAssignmentsData } from '@/components/common/student-assignments-dialogs/types'
import { SubmissionDto } from '@/services/LetterlyApi'
import { StepVideoReview } from './step-video-review'
import { StepVideoReportCoach } from './step-video-report-coach'
import { KnowledgePointsSidebar } from './knowledge-points-sidebar'
import { useSubmissionsForAssignment } from '@/services/query/useSubmissionsForAssignment'
import { useOrganization } from '@/hooks/useOrganization'
import Tabs from '@/components/common/tabs/tabs'
import { ViewError } from '@/components/common/view-error/view-error'
import { Skeleton } from '@/components/ui/skeleton'
import { CircleCheckBig, PencilLine } from 'lucide-react'

const renderTabLabel = (label: string, closed: boolean, isInProgress?: boolean) => (
  <div className="flex items-center gap-2">
    {isInProgress ? (
      <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
    ) : closed ? (
      <CircleCheckBig className="w-4 h-4" />
    ) : (
      <PencilLine className="w-4 h-4" />
    )}
    <div>{label}</div>
  </div>
)

const createFormTabs = (data: any): any[] => {
  if (!data?.rawData) return []

  const tabs: any[] = []

  // Group submissions by round
  const submissionsByRound = new Map<number, { draft?: SubmissionDto; feedback?: SubmissionDto }>()

  data.rawData.forEach((submission: SubmissionDto) => {
    const submissionType = submission.submissionType as any
    const round = submissionType?.round || 1
    const usageType = submissionType?.submissionTypeUsageType?.submissionTypeUsageName

    if (!submissionsByRound.has(round)) {
      submissionsByRound.set(round, {})
    }

    const roundData = submissionsByRound.get(round)!
    if (usageType === 'DRAFT') {
      roundData.draft = submission
    } else if (usageType === 'FEEDBACK') {
      roundData.feedback = submission
    }
  })

  // Create tabs for each round in chronological order
  const sortedRounds = Array.from(submissionsByRound.keys()).sort((a, b) => a - b)

  // Find the latest round (highest round number)
  const latestRound = sortedRounds.length > 0 ? sortedRounds[sortedRounds.length - 1] : null

  sortedRounds.forEach((round) => {
    const roundData = submissionsByRound.get(round)!
    const { draft, feedback } = roundData

    // Add DRAFT tab if draft exists - shows student's submitted video (coach's view)
    if (draft) {
      tabs.push({
        key: `draft-${draft.id}`,
        id: `draft-${draft.id}`,
        label: renderTabLabel(`DRAFT${round}`, draft.closed),
        content: (
          <div className="h-full">
            <ResizablePanelGroup direction="horizontal" className="h-full">
              <ResizablePanel defaultSize={60} minSize={25}>
                <StepVideoReview data={draft} />
              </ResizablePanel>
              <ResizableHandle withHandle className="w-4" />
              <ResizablePanel defaultSize={40} minSize={15}>
                <KnowledgePointsSidebar data={draft} />
              </ResizablePanel>
            </ResizablePanelGroup>
          </div>
        )
      })
    }

    // Add FEEDBACK tab - shows coach's view using the draft data (where video and comments are)
    if (draft) {
      const isLatestRound = round === latestRound
      const hasFeedbackSubmission = !!feedback
      tabs.push({
        key: `feedback-${draft.id}`,
        id: `feedback-${draft.id}`,
        label: renderTabLabel(`FEEDBACK${round}`, draft.closed),
        content: (
          <div className="h-full">
            <ResizablePanelGroup direction="horizontal" className="h-full">
              <ResizablePanel defaultSize={60} minSize={25}>
                <StepVideoReview data={draft} />
              </ResizablePanel>
              <ResizableHandle withHandle className="w-4" />
              <ResizablePanel defaultSize={40} minSize={15}>
                <StepVideoReportCoach
                  data={draft}
                  feedbackData={feedback}
                  isLatestRound={isLatestRound}
                  hasFeedbackSubmission={hasFeedbackSubmission}
                  allSubmissions={data.rawData}
                />
              </ResizablePanel>
            </ResizablePanelGroup>
          </div>
        )
      })
    }
  })

  return tabs
}

export default function StepVideoTask() {
  const { dialogData } = useDialogContext<VideoAssignmentsData>()
  const { id, classTopic, class: classData, parentHeaders, assignmentStatus } = dialogData
  const { organization } = useOrganization()

  // Get student ID from assignment status
  const studentId = assignmentStatus?.user?.id || 0

  // Use the dialog ID directly
  const assignmentId = id

  const { data, error, isPending, isFetching } = useSubmissionsForAssignment(
    [
      organization,
      Number(classData?.id || 0),
      classTopic?.id || 0,
      assignmentId,
      { studentId: studentId || 0 },
      {
        headers: parentHeaders
      }
    ],
    {
      refetchOnMount: true
    }
  )

  if (error) {
    return <ViewError error={error} />
  }

  if (isPending || isFetching) return <Skeleton className="w-full h-8" />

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
