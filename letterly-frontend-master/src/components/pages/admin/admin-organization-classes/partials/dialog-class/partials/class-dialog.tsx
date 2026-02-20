import { useState } from 'react'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FormProvider } from 'react-hook-form'
import { CLASS_DIALOG_SCHEMA } from '../schemas'
import { FORM_FIELD, FORM_LABEL } from '../consts'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { DialogClose } from '@/components/ui/dialog'
import { useSubmitCreateNewClass } from '../hooks/useSubmitCreateNewClass'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { ClassDto } from '@/services/LetterlyApi'
import { splitDateTime } from '@/utils/combine-date-time'
import { processFiles } from '@/utils/processFiles'
import { ClassDialogProps } from '../types'
import { useSubmitUpdateClass } from '../hooks/useSubmitUpdateClass'
import { DialogClassDelete } from '../dialog-class-delete'
import { filterDocuments } from '@/utils/filterDocuments'
import { createSelectOptionSafe } from '@/utils/create-select-option-safe'
import { ClassDialogStep1 } from './class-dialog-step1'
import { ClassDialogStep2 } from './class-dialog-step2'

export const ClassDialog = ({ isEdit }: ClassDialogProps) => {
  const { dialogData, handleClose } = useDialogContext<ClassDto>()
  const submitUpdate = useSubmitUpdateClass()
  const submitCreate = useSubmitCreateNewClass()
  const [currentStep, setCurrentStep] = useState<1 | 2>(1)

  const {
    id,
    coach,
    active,
    closed,
    className: dataClassName,
    documents,
    largePicture,
    smallPicture,
    startAt,
    endAt,
    order,
    archived,
    description,
    rubricName,
    isTemplate,
    classCourses,
    classOverview,
    whatYoullLearn,
    relatedBootcampCourse,
    bylineText
  } = dialogData || {}

  const { coachDocuments, studentDocuments } = filterDocuments(documents || [])

  // Determine initial class type for edit mode
  const initialIsSubscription = dialogData?.isSubscriptionProgram ?? false

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        [FORM_FIELD.CLASS_COACH]: createSelectOptionSafe(coach, 'fullUserName'),
        [FORM_FIELD.CLASS_NAME]: dataClassName ?? '',
        [FORM_FIELD.CLASS_STATUS.ACTIVE]: active ?? false,
        [FORM_FIELD.CLASS_STATUS.CLOSED]: closed ?? false,
        [FORM_FIELD.CLASS_STATUS.ARCHIVED]: archived ?? false,
        [FORM_FIELD.CLASS_STATUS.TEMPLATE]: isTemplate ?? false,
        // Changed to single course select - previous multi-select code commented out below
        [FORM_FIELD.CLASS_COURSES]:
          classCourses && classCourses.length > 0
            ? createSelectOptionSafe(
                {
                  id: Number(classCourses[0].course.id),
                  courseName: classCourses[0].course.courseName || ''
                },
                'courseName'
              )
            : null,
        // Previous multi-select default values (commented out):
        // [FORM_FIELD.CLASS_COURSES]:
        //   classCourses && classCourses.length > 0
        //     ? classCourses
        //         .filter((course) => course.course && course.course.id !== undefined)
        //         .map((course) =>
        //           createSelectOptionSafe(
        //             {
        //               id: Number(course.course.id),
        //               courseName: course.course.courseName || ''
        //             },
        //             'courseName'
        //           )
        //         )
        //     : null,
        [FORM_FIELD.CLASS_LARGE_PICTURE]: {
          filesToUpload: [],
          initialFiles: processFiles(largePicture),
          filesToRemove: []
        },
        [FORM_FIELD.CLASS_SMALL_PICTURE]: {
          filesToUpload: [],
          initialFiles: processFiles(smallPicture),
          filesToRemove: []
        },
        [FORM_FIELD.CLASS_STUDENT_FILES]: {
          filesToUpload: [],
          filesToRemove: [],
          initialFiles: studentDocuments.map((document) => document.id)
        },
        [FORM_FIELD.CLASS_COACH_FILES]: {
          filesToUpload: [],
          filesToRemove: [],
          initialFiles: coachDocuments.map((document) => document.id)
        },
        [FORM_FIELD.CLASS_START_DATE]: startAt ? splitDateTime(startAt).date : undefined,
        [FORM_FIELD.CLASS_START_TIME]: startAt ? splitDateTime(startAt).time : undefined,
        [FORM_FIELD.CLASS_END_DATE]: endAt ? splitDateTime(endAt).date : undefined,
        [FORM_FIELD.CLASS_END_TIME]: endAt ? splitDateTime(endAt).time : undefined,
        [FORM_FIELD.ORDER]: order ?? 0,
        [FORM_FIELD.CLASS_DESCRIPTION]: description ?? '',
        [FORM_FIELD.CLASS_OVERVIEW]: classOverview ?? '',
        [FORM_FIELD.WHAT_YOULL_LEARN]:
          whatYoullLearn && whatYoullLearn.length > 0
            ? whatYoullLearn.filter((item) => item && item.trim())
            : [''],
        [FORM_FIELD.BYLINE_TEXT]: bylineText ?? '',
        [FORM_FIELD.SHOW_UPGRADE_TO_BOOTCAMP]: !!relatedBootcampCourse,
        [FORM_FIELD.SHOW_INSTRUCTOR_ON_BYLINE]: !!coach,
        [FORM_FIELD.RELATED_BOOTCAMP_COURSE_ID]: relatedBootcampCourse
          ? createSelectOptionSafe(
              {
                id: relatedBootcampCourse.id,
                courseName: relatedBootcampCourse.courseName || ''
              },
              'courseName'
            )
          : undefined,
        showTextOnByline: !!bylineText,
        [FORM_FIELD.RUBRIC]: createSelectOptionSafe(rubricName, 'rubricName')
      }
    },
    CLASS_DIALOG_SCHEMA
  )

  // Handle step navigation
  const handleNextStep = async () => {
    // Validate Step 1 fields before proceeding
    const isValid = await form.trigger([
      FORM_FIELD.CLASS_NAME,
      FORM_FIELD.CLASS_COURSES,
      FORM_FIELD.WHAT_YOULL_LEARN
    ])
    if (isValid) {
      setCurrentStep(2)
    }
  }

  const handleBackStep = () => {
    setCurrentStep(1)
  }

  const onSubmit = form.handleSubmit(isEdit ? submitUpdate : submitCreate)

  return (
    <FormProvider {...form}>
      {/* Step Indicator */}
      <div className="flex items-center gap-2 mb-4 pb-4 border-b w-1/3 mx-auto">
        <div
          className={`flex items-center justify-center w-8 h-8 rounded-full ${
            currentStep >= 1 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'
          }`}
        >
          1
        </div>
        <div className={`flex-1 h-1 ${currentStep >= 2 ? 'bg-primary' : 'bg-gray-200'}`} />
        <div
          className={`flex items-center justify-center w-8 h-8 rounded-full ${
            currentStep >= 2 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'
          }`}
        >
          2
        </div>
      </div>

      <form onSubmit={onSubmit} className="flex gap-4 flex-col">
        {/* Step Content */}
        {currentStep === 1 ? <ClassDialogStep1 isEdit={isEdit} /> : <ClassDialogStep2 />}

        {/* Display validation errors */}
        {Object.keys(form.formState.errors).length > 0 && (
          <div className="text-sm text-red-500 space-y-1">
            <p className="font-medium">Please fix the following errors:</p>
            {Object.entries(form.formState.errors).map(([key, error]) => {
              if (key === 'root' || !error?.message) return null
              const fieldLabel = FORM_LABEL[key as keyof typeof FORM_LABEL] || key
              return (
                <p key={key}>
                  {fieldLabel}: {error.message as string}
                </p>
              )
            })}
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between gap-4 pt-4 border-t">
          <DialogClose asChild>
            <Button variant="outlined" type="button">
              Cancel
            </Button>
          </DialogClose>
          <div className="flex gap-4">
            {isEdit && currentStep === 2 && (
              <DialogClassDelete
                id={Number(id)}
                className={dataClassName}
                variant="button"
                onClose={handleClose}
              />
            )}
            {currentStep === 1 ? (
              <Button type="button" onClick={handleNextStep}>
                Next Step
              </Button>
            ) : (
              <>
                <Button type="button" variant="outlined" onClick={handleBackStep}>
                  Back
                </Button>
                <SubmitButton>{isEdit ? 'Update Class' : 'Add Class'}</SubmitButton>
              </>
            )}
          </div>
        </div>
      </form>
    </FormProvider>
  )
}
