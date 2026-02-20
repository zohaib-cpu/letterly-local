import { SubmissionDto } from '@/services/LetterlyApi'
import { useFeedbackView } from '../hooks/useFeedbackView'
import { useStep } from '@/components/pages/coach/coach-dashboard/partials/assignments-dialogs/coach-essay/hooks/useStep'
import { FeedbackInstructions } from './feedback-instructions'
import { EditorFeedbackSection } from './editor-feedback-section'
import { StepReport } from '../../partials/step-report'
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AssignmentsData } from '../../types'
import { CommentsProvider } from '@/components/common/editor/partials/comments-provider'

export const FeedbackContent: React.FC<{ data: SubmissionDto }> = ({ data }) => {
  const { editorInitialValue, plagiarized, assignmentInstructions } = useFeedbackView(data)

  const {
    contentRef,
    isMaximizedEditor,
    editorHeight,
    isMobile,
    toggleEditorSize,
    editorPanelRef,
    panelConfig,
    reportPanelRef
  } = useStep()

  if (isMobile) {
    return (
      <div className="flex flex-col gap-4">
        <FeedbackInstructions
          assignmentInstructions={assignmentInstructions}
          contentRef={contentRef}
          isMaximizedEditor={isMaximizedEditor}
          plagiarized={plagiarized}
        />
        <EditorFeedbackSection
          initialValue={editorInitialValue}
          isMaximizedEditor={isMaximizedEditor}
          toggleEditorSize={toggleEditorSize}
          editorHeight={editorHeight}
          plagiarized={plagiarized}
        />
        <StepReport data={data} isFeedback={true} />
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      <ResizablePanelGroup direction="horizontal" className="h-full flex-1">
        <ResizablePanel ref={editorPanelRef} defaultSize={panelConfig.editor} minSize={25}>
          <div className="space-y-4 h-full flex flex-col">
            <FeedbackInstructions
              assignmentInstructions={assignmentInstructions}
              contentRef={contentRef}
              isMaximizedEditor={isMaximizedEditor}
              plagiarized={plagiarized}
            />
            <EditorFeedbackSection
              initialValue={editorInitialValue}
              isMaximizedEditor={isMaximizedEditor}
              toggleEditorSize={toggleEditorSize}
              editorHeight={editorHeight}
              plagiarized={plagiarized}
            />
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle className="w-4" />
        <ResizablePanel ref={reportPanelRef} defaultSize={panelConfig.report} minSize={15}>
          <StepReport data={data} isFeedback={true} />
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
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
