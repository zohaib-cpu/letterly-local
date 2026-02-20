import TextEditor from '@/components/common/editor/text-editor'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/cn'
import { Maximize2, Minimize2 } from 'lucide-react'
import { Descendant } from 'slate'

interface EditorFeedbackSectionProps {
  initialValue: Descendant[]
  isMaximizedEditor: boolean
  toggleEditorSize: () => void
  editorHeight?: number
  plagiarized: boolean
}

export const EditorFeedbackSection: React.FC<EditorFeedbackSectionProps> = ({
  initialValue,
  isMaximizedEditor,
  toggleEditorSize,
  editorHeight,
  plagiarized
}) => (
  <div className="relative flex flex-col flex-1">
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
      initialValue={initialValue}
      mode="readOnly"
      editorHeight={editorHeight}
      editorClassName={cn({
        'bg-gray-100': plagiarized
      })}
    />
  </div>
)
