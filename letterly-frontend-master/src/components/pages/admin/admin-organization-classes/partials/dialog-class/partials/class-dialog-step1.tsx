import { useFormContext } from 'react-hook-form'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER, CLASS_STATUS_CONFIG } from '../consts'
import { FormText } from '@/components/common/form/components/form-text'
import { FormSwitchGroup } from '@/components/common/form/components/form-switch-group'
import {
  FormFileUpload,
  FormImageUpload
} from '@/components/common/form/components/file-upload-field'
import { FormTextArea } from '@/components/common/form/components/form-textarea'
import { FormNumber } from '@/components/common/form/components/form-number'
// import { SelectorCoach } from './selector-coach' // Removed - Coach is only for subscription classes (configured in Step 2)
// import { CoursesMultiSelect } from './courses-multi-select' // Commented out - changed to single select
import { CourseSelect } from './course-select'
import { RubricNameSelect } from './rubric-name-select'
import { CloneClassSelect } from './clone-class-select'
import { DOCUMENT_ACCESS_PERMISSION } from '@/data/document-permission-type'
import { WhatYoullLearnInput } from './what-youll-learn-input'
import { ClassDialogProps } from '../types'
import { processFiles } from '@/utils/processFiles'
import { filterDocuments } from '@/utils/filterDocuments'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { ClassDto } from '@/services/LetterlyApi'

/**
 * Step 1: Basic Class Information
 * Contains all basic fields including new fields: classOverview and whatYoullLearn
 */
export const ClassDialogStep1 = ({ isEdit }: ClassDialogProps) => {
  const { dialogData } = useDialogContext<ClassDto>()
  const { documents, largePicture, studentDocuments, coachDocuments } = dialogData || {}

  const { coachDocuments: coachDocs, studentDocuments: studentDocs } = filterDocuments(
    documents || []
  )

  return (
    <div className="flex gap-4 flex-col">
      <FormText
        label={FORM_LABEL[FORM_FIELD.CLASS_NAME]}
        name={FORM_FIELD.CLASS_NAME}
        placeholder={FORM_PLACEHOLDER[FORM_FIELD.CLASS_NAME]}
        required
        wrapperClass="space-y-2"
        className="w-full"
      />
      {/* Coach field removed - only for subscription classes (configured in Step 2) */}
      {/* Previous code with Coach field (commented out):
      <div className="grid grid-cols-2 gap-4">
        <FormText
          label={FORM_LABEL[FORM_FIELD.CLASS_NAME]}
          name={FORM_FIELD.CLASS_NAME}
          placeholder={FORM_PLACEHOLDER[FORM_FIELD.CLASS_NAME]}
          required
          wrapperClass="space-y-2"
          className="w-full"
        />
        <SelectorCoach />
      </div>
      */}
      <CourseSelect />
      {/* Previous multi-select code (commented out):
      <CoursesMultiSelect />
      */}
      <FormTextArea
        label={FORM_LABEL[FORM_FIELD.CLASS_DESCRIPTION]}
        name={FORM_FIELD.CLASS_DESCRIPTION}
        placeholder={FORM_PLACEHOLDER[FORM_FIELD.CLASS_DESCRIPTION]}
        className="resize-none"
      />
      <FormTextArea
        label={FORM_LABEL[FORM_FIELD.CLASS_OVERVIEW]}
        name={FORM_FIELD.CLASS_OVERVIEW}
        placeholder={FORM_PLACEHOLDER[FORM_FIELD.CLASS_OVERVIEW]}
        className="resize-none min-h-[120px]"
      />
      <WhatYoullLearnInput />
      <div className="grid gap-4 grid-cols-3 items-stretch">
        <div className="text-sm flex flex-col h-full">
          <FormImageUpload
            accept={{ 'image/*': ['.png', '.jpg', '.jpeg'] }}
            name={FORM_FIELD.CLASS_LARGE_PICTURE}
            // @ts-expect-error -- api type
            initialFiles={processFiles(largePicture, true)}
            classNameList="w-full"
            className="h-full flex flex-col"
            label={FORM_LABEL[FORM_FIELD.CLASS_LARGE_PICTURE]}
          />
        </div>
        <div className="text-sm flex flex-col h-full">
          <FormFileUpload
            accept={{
              'application/msword': ['.doc'],
              'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
              'application/pdf': ['.pdf'],
              'video/mp4': ['.mp4']
            }}
            name={FORM_FIELD.CLASS_STUDENT_FILES}
            initialFiles={studentDocs || []}
            multiple
            className="h-full flex flex-col"
            label={FORM_LABEL[FORM_FIELD.CLASS_STUDENT_FILES]}
            permissionType={DOCUMENT_ACCESS_PERMISSION.STUDENT}
          />
        </div>
        <div className="text-sm flex flex-col h-full">
          <FormFileUpload
            accept={{
              'application/msword': ['.doc'],
              'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
              'application/pdf': ['.pdf'],
              'video/mp4': ['.mp4']
            }}
            name={FORM_FIELD.CLASS_COACH_FILES}
            initialFiles={coachDocs || []}
            multiple
            className="h-full flex flex-col"
            label={FORM_LABEL[FORM_FIELD.CLASS_COACH_FILES]}
            permissionType={DOCUMENT_ACCESS_PERMISSION.COACH}
          />
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <RubricNameSelect />
        <FormNumber
          label={FORM_LABEL[FORM_FIELD.ORDER]}
          placeholder={FORM_PLACEHOLDER[FORM_FIELD.ORDER]}
          name={FORM_FIELD.ORDER}
          wrapperClass="space-y-2"
          min={0}
        />
      </div>
      {!isEdit && (
        <div className="grid md:grid-cols-2 gap-4">
          <CloneClassSelect />
        </div>
      )}
      <FormSwitchGroup
        config={CLASS_STATUS_CONFIG}
        groupClass="flex flex-wrap items-center space-y-0 gap-6"
        label={FORM_LABEL.CLASS_STATUS_GROUP}
      />
    </div>
  )
}
