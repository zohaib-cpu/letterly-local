import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FormProvider, useFormContext } from 'react-hook-form'
import { COURSE_SCHEMA } from '../schemas'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { DialogClose } from '@/components/ui/dialog'
import { useSubmitCreateCourse } from '../hooks/useSubmitCreateCourse'
import { CourseDialogProps } from '../types'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { CourseDto } from '@/services/LetterlyApi'
import { createSelectOptionSafe } from '@/utils/create-select-option-safe'
import { FormText } from '@/components/common/form/components/form-text'
import { FormNumber } from '@/components/common/form/components/form-number'
import { FormSwitch } from '@/components/common/form/components/form-switch'
import { useSubmitUpdateCourse } from '../hooks/useSubmitUpdateCourse'
import { DeleteCourseDialog } from '../delete-course-dialog'
import { ClassesMultiSelect } from './classes-multi-select'
import { ProgramSelect } from './program-select'
import { useSelectedProgramDetails } from '../hooks/useSelectedProgramDetails'
import { Badge } from '@/components/ui/badge'

export const CourseDialog = ({ isEdit }: CourseDialogProps) => {
  const { dialogData, handleClose } = useDialogContext<CourseDto>()

  const {
    subscription,
    courseName,
    id,
    order,
    costUSD,
    active,
    program,
    purchasable,
    classCourses
  } = dialogData
  const submitCreate = useSubmitCreateCourse()
  const submitUpdate = useSubmitUpdateCourse()

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        // Subscription field is hidden - automatically inherits from program in submit handler
        // Language field is hidden - automatically set to English in submit handler
        [FORM_FIELD.COURSE_NAME]: courseName ?? undefined,
        // Subscription date fields are hidden - not mandatory
        // Cost USD field is conditionally shown based on program type (only for bootcamp programs)
        [FORM_FIELD.COST_USD]: costUSD ?? undefined,
        [FORM_FIELD.ORDER]: order ?? undefined,
        [FORM_FIELD.ACTIVE]: active ?? false,
        [FORM_FIELD.PROGRAM]: createSelectOptionSafe(program, 'programName'),
        [FORM_FIELD.PURCHASABLE]: purchasable ?? false,
        [FORM_FIELD.CLASS_IDS]:
          classCourses && classCourses?.length > 0
            ? classCourses.map((classItem) =>
                createSelectOptionSafe(
                  {
                    id: Number(classItem.class.id),
                    className: classItem.class.className || ''
                  },
                  'className'
                )
              )
            : undefined
      }
    },
    COURSE_SCHEMA
  )

  const onSubmit = form.handleSubmit(isEdit ? submitUpdate : submitCreate)

  return (
    <FormProvider {...form}>
      <CourseDialogContent
        isEdit={isEdit}
        onSubmit={onSubmit}
        handleClose={handleClose}
        id={id}
        courseName={courseName}
      />
    </FormProvider>
  )
}

/**
 * Separate component that uses form context
 * This component must be rendered inside FormProvider to access form context
 */
const CourseDialogContent = ({
  isEdit,
  onSubmit,
  handleClose,
  id,
  courseName
}: {
  isEdit: boolean
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>
  handleClose: () => void
  id?: number
  courseName?: string
}) => {
  // Get selected program details to determine subscription status
  // This hook must be called inside FormProvider context
  const { isSubscriptionProgram, isBootcampProgram } = useSelectedProgramDetails()
  const formContext = useFormContext()

  return (
    <form onSubmit={onSubmit} className="flex gap-4 flex-col">
      <div className="grid grid-cols-2 gap-4">
        <FormText
          label={FORM_LABEL[FORM_FIELD.COURSE_NAME]}
          name={FORM_FIELD.COURSE_NAME}
          placeholder={FORM_PLACEHOLDER[FORM_FIELD.COURSE_NAME]}
          required
          wrapperClass="space-y-2"
          className="w-full"
        />
        {/* Language field is hidden - automatically set to English in submit handler */}
        <ProgramSelect />
        {/* Display program type badge (Subscription/Bootcamp) when program is selected */}
        {formContext.watch(FORM_FIELD.PROGRAM) && (
          <div className="col-span-2">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Program Type:</span>
              {isSubscriptionProgram ? (
                <Badge variant="default" className="bg-blue-500">
                  Subscription Program
                </Badge>
              ) : isBootcampProgram ? (
                <Badge variant="default" className="bg-green-500">
                  Bootcamp Program
                </Badge>
              ) : null}
            </div>
          </div>
        )}
        {/* Cost USD field - only shown for bootcamp programs, labeled as "Bootcamp Price" */}
        {isBootcampProgram && (
          <FormNumber
            label="Bootcamp Price"
            placeholder="Enter bootcamp price"
            name={FORM_FIELD.COST_USD}
            wrapperClass="space-y-2"
            required
            min={0}
          />
        )}
        {/* Subscription date fields are hidden - not mandatory */}
        <FormNumber
          label={FORM_LABEL[FORM_FIELD.ORDER]}
          placeholder={FORM_PLACEHOLDER[FORM_FIELD.ORDER]}
          name={FORM_FIELD.ORDER}
          wrapperClass="space-y-2"
          min={0}
        />
        <ClassesMultiSelect />
      </div>
      <div className="flex flex-wrap gap-4">
        {/* Subscription toggle is hidden - automatically inherits from program in submit handler */}
        <FormSwitch label={FORM_LABEL[FORM_FIELD.ACTIVE]} name={FORM_FIELD.ACTIVE} />
        <FormSwitch label={FORM_LABEL[FORM_FIELD.PURCHASABLE]} name={FORM_FIELD.PURCHASABLE} />
      </div>

      <div className="flex justify-between gap-4">
        <DialogClose asChild>
          <Button variant="outlined" type="button">
            Cancel
          </Button>
        </DialogClose>
        <div className="flex gap-4">
          {isEdit && (
            <DeleteCourseDialog
              id={Number(id)}
              variant="button"
              onClose={handleClose}
              courseName={courseName}
            />
          )}
          <SubmitButton>{isEdit ? 'Update Course' : 'Add Course'}</SubmitButton>
        </div>
      </div>
    </form>
  )
}
