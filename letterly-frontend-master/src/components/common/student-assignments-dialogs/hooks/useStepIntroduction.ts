import { useDialogContext } from 'components/common/form/dialog-form/dialog-provider'
import { useSubmitCreateNewSubmission } from './useSubmitCreateNewSubmission'
import { AssignmentsData } from '../types'
import { useScope } from '@/hooks/useScope'

export const useStepIntroduction = () => {
  const { handleNext, dialogData } = useDialogContext<AssignmentsData>()
  const { isAdminScope, isLetterlyAdministratorScope, isSuperAdministratorScope } = useScope()
  const isAnyAdmin = isAdminScope || isLetterlyAdministratorScope || isSuperAdministratorScope

  const {
    assignmentDescription,
    assignmentName,
    assignmentInstructions,
    assignmentStatus,
    id,
    classTopic,
    class: classData
  } = dialogData

  const { latestSubmission } = assignmentStatus || {}

  const newDraft = useSubmitCreateNewSubmission(id, classTopic?.id || 0, Number(classData?.id || 0))
  const shouldCreateNewSubmission = !latestSubmission

  const handleBegin = async () => {
    if (shouldCreateNewSubmission && !isAnyAdmin) {
      await newDraft.handleCreateDraft()
    }
    handleNext()
  }

  return {
    assignmentDescription,
    assignmentInstructions,
    assignmentName,
    shouldCreateNewSubmission,
    handleBegin,
    newDraft,
    isAnyAdmin
  }
}
