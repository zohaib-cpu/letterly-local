import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AssignmentsData } from '../../types'
import { SubmissionDto } from '@/services/LetterlyApi'
import { StepInstructions } from './step-instructions'
import { EditorDraftSection } from './editor-draft-section'
import { useStep } from '../hooks/useStep'
import { StepReportDraft } from './step-report-draft'
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable'
import { CommentsProvider } from '@/components/common/editor/partials/comments-provider'

const StepDraftContent: React.FC<{ data: SubmissionDto }> = (props) => {
  const { dialogData } = useDialogContext<AssignmentsData>()
  const { data } = props
  const { autosaveContent } = data
  const { assignmentInstructions } = dialogData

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
      <div className="flex flex-col gap-4">
        <StepInstructions
          assignmentInstructions={assignmentInstructions}
          isMaximizedEditor={isMaximizedEditor}
          contentRef={contentRef}
        />
        <EditorDraftSection
          isMaximizedEditor={isMaximizedEditor}
          toggleEditorSize={toggleEditorSize}
          editorHeight={editorHeight}
          autosaveContent={autosaveContent}
        />
        <div>
          <StepReportDraft data={data} />
        </div>
      </div>
    )
  }

  return (
    <div className="h-auto">
      <ResizablePanelGroup direction="horizontal" className="h-full">
        <ResizablePanel ref={editorPanelRef} defaultSize={panelConfig.editor} minSize={25}>
          <div className="space-y-4">
            <StepInstructions
              assignmentInstructions={assignmentInstructions}
              isMaximizedEditor={isMaximizedEditor}
              contentRef={contentRef}
            />
            <EditorDraftSection
              isMaximizedEditor={isMaximizedEditor}
              toggleEditorSize={toggleEditorSize}
              editorHeight={editorHeight}
              autosaveContent={autosaveContent}
            />
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle className="w-4" />
        <ResizablePanel ref={reportPanelRef} defaultSize={panelConfig.report} minSize={15}>
          <StepReportDraft data={data} />
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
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
