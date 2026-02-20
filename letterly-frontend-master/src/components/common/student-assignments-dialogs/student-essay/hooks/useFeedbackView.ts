import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AssignmentsData } from '../../types'
import { SubmissionDto } from '@/services/LetterlyApi'
import { ensureValidContent } from '@/components/common/editor/utils/ensureValidContent'

export const useFeedbackView = (data: SubmissionDto) => {
  const { dialogData } = useDialogContext<AssignmentsData>()
  const { autosaveContent, plagiarized } = data
  const { assignmentInstructions, assignmentStatus } = dialogData

  const editorInitialValue = plagiarized
    ? ensureValidContent(assignmentStatus?.latestSubmission?.autosaveContent)
    : ensureValidContent(autosaveContent)

  return {
    editorInitialValue,
    plagiarized,
    assignmentInstructions
  }
}
