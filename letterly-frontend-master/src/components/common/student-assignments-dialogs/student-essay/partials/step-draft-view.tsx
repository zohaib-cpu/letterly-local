import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { SubmissionDto } from '@/services/LetterlyApi'
import { AssignmentsData } from '../../types'
import { useStep } from '@/components/pages/coach/coach-dashboard/partials/assignments-dialogs/coach-essay/hooks/useStep'
import { FormProvider } from 'react-hook-form'
import { EditorDraftSection } from './editor-draft-section'
import { StepReport } from '../../partials/step-report'
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable'
import { CommentsProvider } from '@/components/common/editor/partials/comments-provider'
import { useDraftForm } from '../hooks/useDraftForm'
import { DraftInstructions } from './draft-instructions'

const StepDraftContent: React.FC<{ data: SubmissionDto }> = ({ data }) => {
  const { dialogData } = useDialogContext<AssignmentsData>()
  const { form, submissionResponse, closed, onSubmit, editorRef } = useDraftForm(data)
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

  if (isMobile) {
    return (
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <DraftInstructions
            assignmentInstructions={dialogData.assignmentInstructions}
            contentRef={contentRef}
            isMaximizedEditor={isMaximizedEditor}
          />
          <EditorDraftSection
            closed={closed}
            isParentScope={dialogData.isParentScope}
            isMaximizedEditor={isMaximizedEditor}
            toggleEditorSize={toggleEditorSize}
            editorHeight={editorHeight}
            editorRef={editorRef}
          />
          <StepReport data={submissionResponse} />
        </form>
      </FormProvider>
    )
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="h-full flex flex-col">
        <ResizablePanelGroup direction="horizontal" className="h-full flex-1">
          <ResizablePanel ref={editorPanelRef} defaultSize={panelConfig.editor} minSize={25}>
            <div className="space-y-4 h-full flex flex-col">
              <DraftInstructions
                assignmentInstructions={dialogData.assignmentInstructions}
                contentRef={contentRef}
                isMaximizedEditor={isMaximizedEditor}
              />
              <EditorDraftSection
                closed={closed}
                isParentScope={dialogData.isParentScope}
                isMaximizedEditor={isMaximizedEditor}
                toggleEditorSize={toggleEditorSize}
                editorHeight={editorHeight}
                editorRef={editorRef}
              />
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

export const StepDraftView: React.FC<{
  data: SubmissionDto
}> = (props) => {
  return (
    <CommentsProvider>
      <StepDraftContent {...props} />
    </CommentsProvider>
  )
}
