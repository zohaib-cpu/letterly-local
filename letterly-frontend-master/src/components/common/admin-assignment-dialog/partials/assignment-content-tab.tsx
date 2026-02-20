import { FormTextEditor } from '@/components/common/form/components/form-text-editor'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER, VIDEO_FORM_LABEL } from '../consts'
import { RubricNameSelect } from './rubric-name-select'
import { ASSIGNMENT_EDITOR_CONFIG } from '../configs/assignment-editor-config'
import { CommentsProvider } from '@/components/common/editor/partials/comments-provider'
import { FormNumber } from '@/components/common/form/components/form-number'
import { FormDuration } from '@/components/common/form/components/form-duration'
import { useFormContext } from 'react-hook-form'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'

export const AssignmentContentTab = () => {
  const { watch } = useFormContext()
  const assignmentType = watch(FORM_FIELD.ASSIGNMENT_TYPE)

  // Check if assignment type is RECORDING (id: 4 or label contains "RECORDING" or "VIDEO" for backward compatibility)
  const isVideoAssignment =
    assignmentType?.id === 4 ||
    assignmentType?.value === 4 ||
    assignmentType?.label?.toUpperCase() === 'RECORDING' ||
    assignmentType?.label?.toUpperCase() === 'VIDEO'

  return (
    <CommentsProvider>
      <div className="space-y-4">
        <FormTextEditor
          label={FORM_LABEL[FORM_FIELD.INSTRUCTIONS]}
          name={FORM_FIELD.INSTRUCTIONS}
          mode="editor"
          config={ASSIGNMENT_EDITOR_CONFIG}
          editorHeight={200}
        />
        <Accordion type="single" collapsible className="w-full rounded-md border p-4">
          <AccordionItem value="description">
            <AccordionTrigger className="text-left py-0">
              {FORM_LABEL[FORM_FIELD.DESCRIPTION]}
            </AccordionTrigger>
            <AccordionContent>
              <FormTextEditor
                label=""
                name={FORM_FIELD.DESCRIPTION}
                mode="editor"
                config={ASSIGNMENT_EDITOR_CONFIG}
                editorHeight={200}
              />
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* Conditionally render duration fields for Video or word limit fields for Essay */}
        {isVideoAssignment ? (
          <div className="grid grid-cols-2 gap-4">
            <FormDuration
              label={VIDEO_FORM_LABEL[FORM_FIELD.ESSAY_WORD_LIMIT_MIN]}
              name={FORM_FIELD.ESSAY_WORD_LIMIT_MIN}
              placeholder="00:05"
              min={5} // 5 seconds minimum
              max={600} // 10 minutes maximum
              wrapperClass="space-y-2"
            />
            <FormDuration
              label={VIDEO_FORM_LABEL[FORM_FIELD.ESSAY_WORD_LIMIT_MAX]}
              name={FORM_FIELD.ESSAY_WORD_LIMIT_MAX}
              placeholder="10:00"
              min={5} // 5 seconds minimum
              max={600} // 10 minutes maximum
              wrapperClass="space-y-2"
            />
          </div>
        ) : assignmentType?.id === 1 || assignmentType?.value === 1 ? (
          // Show word limit fields only for Essay assignments
          <div className="grid grid-cols-2 gap-4">
            <FormNumber
              label={FORM_LABEL[FORM_FIELD.ESSAY_WORD_LIMIT_MIN]}
              name={FORM_FIELD.ESSAY_WORD_LIMIT_MIN}
              placeholder={FORM_PLACEHOLDER[FORM_FIELD.ESSAY_WORD_LIMIT_MIN]}
              min={0}
              step={1}
              max={100000}
              wrapperClass="space-y-2"
            />
            <FormNumber
              label={FORM_LABEL[FORM_FIELD.ESSAY_WORD_LIMIT_MAX]}
              name={FORM_FIELD.ESSAY_WORD_LIMIT_MAX}
              placeholder={FORM_PLACEHOLDER[FORM_FIELD.ESSAY_WORD_LIMIT_MAX]}
              min={0}
              step={1}
              max={100000}
              wrapperClass="space-y-2"
            />
          </div>
        ) : null}

        <div className="grid md:grid-cols-2 gap-4">
          <RubricNameSelect />
        </div>
      </div>
    </CommentsProvider>
  )
}
