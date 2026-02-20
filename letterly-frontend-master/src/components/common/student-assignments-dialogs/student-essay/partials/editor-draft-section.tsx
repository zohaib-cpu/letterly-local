import {
  FormTextEditor,
  FormTextEditorRef
} from '@/components/common/form/components/form-text-editor'
import { Button } from '@/components/ui/button'
import { Maximize2, Minimize2 } from 'lucide-react'
import { FORM_FIELD } from '../consts'
import { STUDENT_ESSAY_EDITOR_CONFIG } from '../configs/student-essay-editor-config'
import { RefObject } from 'react'

interface EditorDraftSectionProps {
  closed: boolean
  isMaximizedEditor: boolean
  toggleEditorSize: () => void
  editorHeight: number
  isParentScope?: boolean
  editorRef?: RefObject<FormTextEditorRef>
}

export const EditorDraftSection: React.FC<EditorDraftSectionProps> = ({
  closed,
  isMaximizedEditor,
  toggleEditorSize,
  editorHeight,
  isParentScope,
  editorRef
}) => {
  return (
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
      <FormTextEditor
        name={FORM_FIELD.STUDENT_ESSAY}
        mode={closed || isParentScope ? 'readOnly' : 'editor'}
        editorHeight={editorHeight}
        config={STUDENT_ESSAY_EDITOR_CONFIG}
        editorRef={editorRef}
      />
    </div>
  )
}
