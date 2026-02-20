import React, { useMemo } from 'react'
import { useFormWithSchema } from '../../form/hooks/useFormWithSchema'
import { FormProvider } from 'react-hook-form'
import { LESSON_DIALOG_SCHEMA } from '../schemas'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { FormText } from '../../form/components/form-text'
import { FormSwitch } from '../../form/components/form-switch'
import { Button } from '../../../ui/button'
import { SubmitButton } from '../../form/components/form-btn-submit'
import { DialogClose } from '../../../ui/dialog'
import { LessonDialogProps } from '../types'
import { FormTextArea } from '@/components/common/form/components/form-textarea'
import { useSubmitCreateClassTopic } from '../hooks/useSubmitCreateClassTopic'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { ClassTopicDto } from '@/services/LetterlyApi'
import { DialogLessonDelete } from '../dialog-lesson-delete'
import { useSubmitUpdateClassTopic } from '../hooks/useSubmitUpdateClassTopic'
import { SelectLessonPublicationType } from './select-lesson-publication-type'
import { createSelectOptionSafe } from '@/utils/create-select-option-safe'
import { FormNumber } from '../../form/components/form-number'
import { useClassSelector } from '../hooks/useClassSelector'

export const FormLesson: React.FC<LessonDialogProps> = ({
  currentClassId,
  isEdit = false,
  isUnit = false
}) => {
  const { dialogData, handleClose } = useDialogContext<ClassTopicDto>()
  const { active, description, title, id, publicationType, class: classObject, order } = dialogData

  const classId = classObject ? Number(classObject.id) : currentClassId

  const submitUpdate = useSubmitUpdateClassTopic()
  const submitCreate = useSubmitCreateClassTopic()

  const prefillClass = classObject
    ? {
        id: Number(classObject.id),
        className: classObject.className
      }
    : undefined

  const { data: allClasses } = useClassSelector(prefillClass)

  const selectedClass = useMemo(() => {
    if (!classId) return null
    return allClasses.find((classOption) => classOption.id === Number(classId)) || null
  }, [allClasses, classId])

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        // Class field: always set in form values (hidden when currentClassId is provided)
        // When opened from a specific class context (currentClassId), we still need
        // a valid option object for schema validation, even before async options load.
        [FORM_FIELD.LESSON_CLASS]:
          selectedClass ||
          createSelectOptionSafe(classObject, 'className') ||
          (classId
            ? {
                id: classId,
                value: classId,
                label: 'Current class'
              }
            : undefined),
        [FORM_FIELD.LESSON_NAME]: title || '',
        [FORM_FIELD.LESSON_STATUS.ACTIVE]: active ?? true,
        [FORM_FIELD.LESSON_DESCRIPTION]: description || '',
        [FORM_FIELD.PUBLICATION_TYPE]: createSelectOptionSafe(publicationType, 'publicationType'),
        [FORM_FIELD.ORDER]: order ?? 0
      }
    },
    LESSON_DIALOG_SCHEMA
  )

  const onSubmit = form.handleSubmit(isEdit ? submitUpdate : submitCreate)

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex gap-4 flex-col">
        {/* Class field: hidden when currentClassId is provided (auto-filled from class page context) */}
        {/* Field value is set in defaultValues, so form still has the class data */}
        <div className="grid grid-cols-2 gap-4">
          <FormText
            label={isUnit ? 'Unit Name' : FORM_LABEL[FORM_FIELD.LESSON_NAME]}
            name={FORM_FIELD.LESSON_NAME}
            placeholder={isUnit ? 'Enter unit name' : FORM_PLACEHOLDER[FORM_FIELD.LESSON_NAME]}
            required
            wrapperClass="space-y-2"
            className="w-full"
          />
          <SelectLessonPublicationType />
        </div>
        <FormTextArea
          label={FORM_LABEL[FORM_FIELD.LESSON_DESCRIPTION]}
          name={FORM_FIELD.LESSON_DESCRIPTION}
          placeholder={FORM_PLACEHOLDER[FORM_FIELD.LESSON_DESCRIPTION]}
          className="resize-none"
        />
        <div className="flex flex-col gap-4">
          <FormNumber
            label={FORM_LABEL[FORM_FIELD.ORDER]}
            placeholder={FORM_PLACEHOLDER[FORM_FIELD.ORDER]}
            name={FORM_FIELD.ORDER}
            wrapperClass="space-y-2"
            min={0}
          />
          <FormSwitch
            label={FORM_LABEL[FORM_FIELD.LESSON_STATUS.ACTIVE]}
            name={FORM_FIELD.LESSON_STATUS.ACTIVE}
            wrapperClass="space-y-2"
          />
        </div>
        <div className="flex justify-between gap-4">
          <DialogClose asChild>
            <Button variant="outlined" type="button">
              Cancel
            </Button>
          </DialogClose>
          <div className="flex gap-4">
            {isEdit && (
              <DialogLessonDelete
                classId={classObject.id}
                id={Number(id.toString())}
                variant="button"
                onClose={handleClose}
                title={title}
              />
            )}
            <SubmitButton>
              {isEdit
                ? isUnit
                  ? 'Update Unit'
                  : 'Update lesson'
                : isUnit
                  ? 'Create Unit'
                  : 'Create lesson'}
            </SubmitButton>
          </div>
        </div>
      </form>
    </FormProvider>
  )
}
