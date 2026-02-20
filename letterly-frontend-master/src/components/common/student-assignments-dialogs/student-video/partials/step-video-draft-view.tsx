import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { SubmissionDto } from '@/services/LetterlyApi'
import { VideoAssignmentsData } from '../../types'
import { FormProvider } from 'react-hook-form'
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable'
import { useVideoDraftForm } from '../hooks/useVideoDraftForm'
import { VideoDraftInstructions } from './video-draft-instructions'
import { VideoDraftSection } from './video-draft-section'
import { VideoReadOnlySection } from './video-readonly-section'
import { StepReport } from '../../partials/step-report'
import { useStep } from '@/components/pages/coach/coach-dashboard/partials/assignments-dialogs/coach-essay/hooks/useStep'
import { useSubmissionsForAssignment } from '@/services/query/useSubmissionsForAssignment'
import { useOrganization } from '@/hooks/useOrganization'
import { useParentChildDetails } from '@/hooks/useParentChildDetails'
import { useMemo } from 'react'

const StepVideoDraftContent: React.FC<{ data: SubmissionDto }> = ({ data }) => {
  const { dialogData } = useDialogContext<VideoAssignmentsData>()
  const { form, submissionResponse, closed, onSubmit } = useVideoDraftForm(data)
  const {
    contentRef,
    isMaximizedEditor,
    editorHeight,
    isMobile,
    toggleEditorSize,
    editorPanelRef,
    reportPanelRef,
    panelConfig
  } = useStep()

  const { organization } = useOrganization()
  const { parentHeaders } = useParentChildDetails()
  const { assignmentStatus, id: assignmentId, class: classData, classTopic } = dialogData
  const { user: student } = assignmentStatus || {}

  // Fetch all submissions to check if this draft has been reviewed
  const { data: submissionsData } = useSubmissionsForAssignment([
    organization,
    Number(classData?.id || 0),
    classTopic?.id || 0,
    assignmentId,
    { studentId: student?.id || 0 },
    {
      headers: parentHeaders
    }
  ])

  // Check if this draft has been reviewed (has corresponding FEEDBACK submission)
  const hasBeenReviewed = useMemo(() => {
    if (!submissionsData?.rawData) return false

    const currentRound = data?.submissionType?.round || 1
    const isDraftSubmission =
      data?.submissionType?.submissionTypeUsageType?.submissionTypeUsageName === 'DRAFT'

    if (!isDraftSubmission) return false

    // Look for a FEEDBACK submission with the same round
    const existingFeedback = submissionsData.rawData.find((sub: any) => {
      const subType = sub.submissionType
      const isFeedback = subType?.submissionTypeUsageType?.submissionTypeUsageName === 'FEEDBACK'
      const subRound = subType?.round || 1
      return isFeedback && subRound === currentRound
    })

    return !!existingFeedback
  }, [submissionsData?.rawData, data?.submissionType])

  // Determine if we should show the submitted video instead of camera preview
  // Show submitted video if: draft is closed (submitted) AND not yet reviewed
  const shouldShowSubmittedVideo = closed && !hasBeenReviewed

  if (isMobile) {
    return (
      <FormProvider {...form}>
        <form
          id={`video-draft-form-${submissionResponse.id}`}
          onSubmit={form.handleSubmit(onSubmit)}
          className="h-full flex flex-col gap-4"
        >
          <VideoDraftInstructions
            assignmentInstructions={dialogData.assignmentInstructions}
            contentRef={contentRef}
            isMaximizedEditor={isMaximizedEditor}
          />
          {hasBeenReviewed ? (
            <VideoReadOnlySection
              data={data}
              isMaximizedEditor={isMaximizedEditor}
              toggleEditorSize={toggleEditorSize}
              editorHeight={editorHeight}
            />
          ) : shouldShowSubmittedVideo ? (
            <VideoReadOnlySection
              data={data}
              isMaximizedEditor={isMaximizedEditor}
              toggleEditorSize={toggleEditorSize}
              editorHeight={editorHeight}
            />
          ) : (
            <VideoDraftSection
              closed={closed}
              isParentScope={dialogData.isParentScope}
              isMaximizedEditor={isMaximizedEditor}
              toggleEditorSize={toggleEditorSize}
              editorHeight={editorHeight}
            />
          )}
          <StepReport data={submissionResponse} />
        </form>
      </FormProvider>
    )
  }

  return (
    <FormProvider {...form}>
      <form
        id={`video-draft-form-${submissionResponse.id}`}
        onSubmit={form.handleSubmit(onSubmit)}
        className="h-full flex flex-col"
      >
        <ResizablePanelGroup direction="horizontal" className="h-full flex-1">
          <ResizablePanel ref={editorPanelRef} defaultSize={panelConfig.editor} minSize={25}>
            <div className="space-y-4 h-full flex flex-col">
              <VideoDraftInstructions
                assignmentInstructions={dialogData.assignmentInstructions}
                contentRef={contentRef}
                isMaximizedEditor={isMaximizedEditor}
              />
              {hasBeenReviewed ? (
                <VideoReadOnlySection
                  data={data}
                  isMaximizedEditor={isMaximizedEditor}
                  toggleEditorSize={toggleEditorSize}
                  editorHeight={editorHeight}
                />
              ) : shouldShowSubmittedVideo ? (
                <VideoReadOnlySection
                  data={data}
                  isMaximizedEditor={isMaximizedEditor}
                  toggleEditorSize={toggleEditorSize}
                  editorHeight={editorHeight}
                />
              ) : (
                <VideoDraftSection
                  closed={closed}
                  isParentScope={dialogData.isParentScope}
                  isMaximizedEditor={isMaximizedEditor}
                  toggleEditorSize={toggleEditorSize}
                  editorHeight={editorHeight}
                />
              )}
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle className="w-4" />
          <ResizablePanel ref={reportPanelRef} defaultSize={panelConfig.report} minSize={15}>
            <StepReport data={submissionResponse} />
          </ResizablePanel>
        </ResizablePanelGroup>
      </form>
    </FormProvider>
  )
}

export const StepVideoDraftView: React.FC<{
  data: SubmissionDto
}> = (props) => {
  return <StepVideoDraftContent {...props} />
}
