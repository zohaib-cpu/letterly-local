import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { SubmissionDto } from '@/services/LetterlyApi'
import { AssignmentsData } from '../../types'
import { useStep } from '../hooks/useStep'
import { FormProvider } from 'react-hook-form'
import { StepInstructions } from './step-instructions'
import { EditorFeedbackSection } from './editor-feedback-section'
import { ReportCoach } from './step-report-coach'
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable'
import { CommentsProvider } from '@/components/common/editor/partials/comments-provider'
import { useFeedbackForm } from '../hooks/useFeedbackForm'

const FeedbackContent: React.FC<{ data: SubmissionDto }> = ({ data }) => {
  const { dialogData } = useDialogContext<AssignmentsData>()
  const { id: assignmentId, class: classData, classTopic, assignmentStatus } = dialogData
  const { user } = assignmentStatus
  const { form, submissionResponse, closed, feedbackKnowledgePoints, onSubmit } =
    useFeedbackForm(data)

  const {
    contentRef,
    isMaximizedEditor,
    editorHeight,
    isMobile,
    toggleEditorSize,
    reportPanelRef,
    editorPanelRef,
    panelConfig
  } = useStep()

  if (isMobile) {
    return (
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <StepInstructions
            assignmentInstructions={dialogData.assignmentInstructions}
            contentRef={contentRef}
            isMaximizedEditor={isMaximizedEditor}
          />
          <EditorFeedbackSection
            assignmentId={assignmentId}
            classId={classData.id}
            classTopicId={classTopic.id}
            studentId={user.id}
            submissionId={assignmentStatus.latestSubmission.id}
            initialAIComments={feedbackKnowledgePoints}
            closed={closed}
            isMaximizedEditor={isMaximizedEditor}
            toggleEditorSize={toggleEditorSize}
            editorHeight={editorHeight}
          />
          <ReportCoach data={submissionResponse} onSubmit={onSubmit} />
        </form>
      </FormProvider>
    )
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="h-auto w-full">
        <ResizablePanelGroup direction="horizontal" className="h-full">
          <ResizablePanel ref={editorPanelRef} defaultSize={panelConfig.editor} minSize={25}>
            <div className="space-y-4">
              <StepInstructions
                assignmentInstructions={dialogData.assignmentInstructions}
                contentRef={contentRef}
                isMaximizedEditor={isMaximizedEditor}
              />
              <EditorFeedbackSection
                assignmentId={assignmentId}
                classId={classData.id}
                classTopicId={classTopic.id}
                studentId={user.id}
                submissionId={assignmentStatus.latestSubmission.id}
                closed={closed}
                initialAIComments={feedbackKnowledgePoints}
                isMaximizedEditor={isMaximizedEditor}
                toggleEditorSize={toggleEditorSize}
                editorHeight={editorHeight}
              />
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle className="w-4" />
          <ResizablePanel ref={reportPanelRef} defaultSize={panelConfig.report} minSize={15}>
            <ReportCoach data={submissionResponse} onSubmit={onSubmit} />
          </ResizablePanel>
        </ResizablePanelGroup>
      </form>
    </FormProvider>
  )
}

export const StepFeedbackView: React.FC<{
  data: SubmissionDto
}> = (props) => {
  const { dialogData } = useDialogContext<AssignmentsData>()
  return (
    <CommentsProvider knowledgePoints={dialogData.mergedGlobalKnowledgePoints}>
      <FeedbackContent {...props} />
    </CommentsProvider>
  )
}
