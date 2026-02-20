import { FormText } from '@/components/common/form/components/form-text'
import { AssignmentTypeSelect } from './assignment-type-select'
import { ClassTopicSelect } from './class-topic-select'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER, ROUND_OPTIONS } from '../consts'
import { ClassSelect } from './class-select'
import { FormDatePicker } from '@/components/common/form/components/form-date-picker'
import { FormTimePicker } from '@/components/common/form/components/form-time-picker'
import { AssignmentClassificationSelect } from './assignment-classification-select'
import { DifficultyLevelSelect } from './difficulty-level-select'
import { FormNumber } from '@/components/common/form/components/form-number'
import { FormSwitch } from '@/components/common/form/components/form-switch'
import { FormSelect } from '@/components/common/form/components/form-select'
import React, { useEffect } from 'react'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { useAssignmentTestHelper } from '../hooks/useAssignmentTestHelper'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { useFormContext } from 'react-hook-form'

interface AssignmentDetailsTabProps {
  selectedClass: number | undefined
  setSelectedClass: (value: number) => void
}

export const AssignmentDetailsTab = ({
  selectedClass,
  setSelectedClass
}: AssignmentDetailsTabProps) => {
  const { isOpenDialog } = useDialogContext()
  const { populateTestData } = useAssignmentTestHelper()
  const { watch, setValue } = useFormContext()
  
  // Watch assignment type to conditionally show/hide fields
  const assignmentType = watch(FORM_FIELD.ASSIGNMENT_TYPE)
  const isLessonType = assignmentType?.label?.toLowerCase().includes('lesson') || false

  // Set default values for lesson type when assignment type changes
  useEffect(() => {
    if (isLessonType) {
      // Set default values for lesson type
      setValue(FORM_FIELD.TURN_AROUND_TIME, 1, { shouldValidate: false })
      setValue(FORM_FIELD.TOTAL_ROUNDS, { id: 'round-1', value: '1', label: '1' }, { shouldValidate: false })
    }
  }, [isLessonType, setValue])

  // Focus on title field when dialog opens
  useEffect(() => {
    if (isOpenDialog) {
      // Use setTimeout to ensure the dialog is fully rendered
      const timeoutId = setTimeout(() => {
        const titleInput = document.getElementById(FORM_FIELD.TITLE)
        if (titleInput) {
          titleInput.focus()
        }
      }, 100)

      return () => clearTimeout(timeoutId)
    }
    // No cleanup needed when dialog is closed
    return undefined
  }, [isOpenDialog])

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <ClassSelect onClassChange={setSelectedClass} />
        <ClassTopicSelect selectedClass={selectedClass} />
        <AssignmentTypeSelect />
        <FormText
          label={FORM_LABEL[FORM_FIELD.TITLE]}
          name={FORM_FIELD.TITLE}
          placeholder={FORM_PLACEHOLDER[FORM_FIELD.TITLE]}
          required
          wrapperClass="space-y-2"
          className="w-full"
          onTestDoubleClick={populateTestData}
        />
        <div className="grid grid-cols-2 gap-4">
          <FormDatePicker
            label={FORM_LABEL[FORM_FIELD.DUE_DATE]}
            name={FORM_FIELD.DUE_DATE}
            required
          />
          <FormTimePicker
            name={FORM_FIELD.DUE_DATE_TIME}
            label={FORM_LABEL[FORM_FIELD.DUE_DATE_TIME]}
            required
            wrapperClass="items-end"
          />
        </div>
        <AssignmentClassificationSelect />
        <DifficultyLevelSelect />
        {!isLessonType && (
          <div className="grid grid-cols-2 gap-4">
            <FormNumber
              label={FORM_LABEL[FORM_FIELD.TURN_AROUND_TIME]}
              name={FORM_FIELD.TURN_AROUND_TIME}
              placeholder={FORM_PLACEHOLDER[FORM_FIELD.TURN_AROUND_TIME]}
              required
              min={1}
              wrapperClass="space-y-2"
            />
            <FormSelect
              isPopoverModal
              label={FORM_LABEL[FORM_FIELD.TOTAL_ROUNDS]}
              name={FORM_FIELD.TOTAL_ROUNDS}
              required
              options={ROUND_OPTIONS}
              wrapperClass="space-y-2"
              className="w-full"
            />
          </div>
        )}
        <FormNumber
          label={FORM_LABEL[FORM_FIELD.ORDER]}
          name={FORM_FIELD.ORDER}
          placeholder={FORM_PLACEHOLDER[FORM_FIELD.ORDER]}
          required
          wrapperClass="w-2/4 space-y-2"
          min={0}
        />
      </div>
      <div className="flex flex-row gap-4">
        <TooltipProvider>
          <div className="space-y-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <div>
                  <FormSwitch label={FORM_LABEL[FORM_FIELD.IS_FREE]} name={FORM_FIELD.IS_FREE} />
                </div>
              </TooltipTrigger>
              <TooltipContent
                className="w-[200px] bg-white text-black border border-gray-200 p-3 shadow-lg"
                side="bottom"
                align="start"
                sideOffset={5}
                collisionPadding={10}
              >
                {/* <p className="font-medium mb-1">{FORM_LABEL[FORM_FIELD.IS_FREE]}</p> */}
                <p className="text-xs">
                  Turn it on if this assignment belongs to a subscription and you want this
                  assignment free for all unsubscribed user too.
                </p>
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
        <FormSwitch
          label={FORM_LABEL[FORM_FIELD.ESSAY_ALLOWED_FOR_PUBLICATION]}
          name={FORM_FIELD.PUBLISHING_ALLOWED}
          wrapperClass="space-y-2"
        />
        <FormSwitch
          label={FORM_LABEL[FORM_FIELD.ASSIGNMENT_ACTIVE]}
          name={FORM_FIELD.ASSIGNMENT_ACTIVE}
          wrapperClass="space-y-2"
        />
      </div>
    </div>
  )
}
