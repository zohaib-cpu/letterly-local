import TextEditor from '@/components/common/editor/text-editor'
import { ensureValidContent } from '@/components/common/editor/utils/ensureValidContent'
import { Button } from '@/components/ui/button'
import { Maximize2, Minimize2 } from 'lucide-react'

interface EditorDraftSectionProps {
  isMaximizedEditor: boolean
  toggleEditorSize: () => void
  editorHeight?: number
  autosaveContent: string | undefined
}

export const EditorDraftSection: React.FC<EditorDraftSectionProps> = ({
  isMaximizedEditor,
  toggleEditorSize,
  editorHeight,
  autosaveContent
}) => (
  <div className="relative flex flex-col">
    <Button
      variant="icon"
      type="button"
      className="p-0 w-fit ml-auto"
      onClick={toggleEditorSize}
      title="Toggle editor size"
    >
      {isMaximizedEditor ? <Minimize2 /> : <Maximize2 />}
    </Button>
    <TextEditor
      initialValue={ensureValidContent(autosaveContent)}
      mode="readOnly"
      editorHeight={editorHeight}
    />
  </div>
)
