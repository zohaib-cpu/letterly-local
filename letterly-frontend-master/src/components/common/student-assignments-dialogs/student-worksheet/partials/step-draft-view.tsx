import React from 'react'
import { FormProvider } from 'react-hook-form'
import { format } from 'date-fns'
import { SubmissionDto } from '@/services/LetterlyApi'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AssignmentsData } from '../../types'
import { useSubmitStudentWorksheet } from '../hooks/useSubmitStudentWorksheet'
import { StepReport } from '../../partials/step-report'
import { StepsDetails } from '../../partials/steps-details'
import { ScrollArea } from '@/components/ui/scroll-area'
import { DialogDescription } from '@/components/ui/dialog'
import { Card } from '@/components/ui/card'
import { RichTextDisplay } from '@/components/common/rich-text-display/rich-text-display'
import ReadingMaterials from '@/components/common/form/dialog-form/partials/reading-materials'
import WordIcon from 'assets/word-icon.svg'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'
import { FormFileUpload } from '@/components/common/form/components/file-upload-field'
import { FORM_FIELD } from '../consts'
import { useDraftForm } from '../hooks/useDraftForm'
import { CommentsProvider } from '@/components/common/editor/partials/comments-provider'

const StepDraftContent: React.FC<{ data: SubmissionDto }> = ({ data }) => {
  const { dialogData } = useDialogContext<AssignmentsData>()
  const {
    assignmentInstructions,
    id,
    classTopic,
    classDocuments,
    classTopicDocuments,
    class: classData
  } = dialogData

  const { form, submission, setSubmission } = useDraftForm(data)

  const { documents, closed, submissionAt } = submission

  const onSubmit = useSubmitStudentWorksheet(
    form,
    id,
    classTopic?.id || 0,
    Number(classData?.id || 0),
    setSubmission
  )

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-12 gap-6">
        <div className="space-y-4 col-span-12 lg:col-span-8">
          <div className="flex flex-wrap gap-4">
            <StepsDetails />
          </div>
          {assignmentInstructions && (
            <Accordion type="single" collapsible className="w-full rounded-md border p-4">
              <AccordionItem value="instructions">
                <AccordionTrigger className="text-left py-0">Instructions</AccordionTrigger>
                <AccordionContent>
                  <ScrollArea className="h-[200px] w-full">
                    <div className="space-y-4 sm:space-y-6">
                      <DialogDescription className="text-sm">
                        <RichTextDisplay content={assignmentInstructions} className="text-sm" />
                      </DialogDescription>
                    </div>
                  </ScrollArea>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          )}
          {!closed && (
            <FormFileUpload
              name={FORM_FIELD.STUDENT_WORKSHEET}
              initialFiles={documents}
              accept={{
                doc: ['.doc'],
                docx: ['.docx'],
                pdf: ['.pdf']
              }}
              multiple
              isDownloadableSwitch={false}
            />
          )}
          {closed && documents.length > 0 && submissionAt && (
            <Card className="py-4 px-6 space-y-3">
              <ReadingMaterials
                documents={documents}
                title={`Student submission: ${format(new Date(submissionAt), 'MMMM d, yyyy h:mm a')}`}
                titleVariant="large"
                icon={<WordIcon className="h-8 w-8" />}
              />
            </Card>
          )}
          {(classDocuments.length > 0 || classTopicDocuments.length > 0) && (
            <Card className="py-4 px-6 space-y-3">
              {classDocuments.length > 0 && (
                <ReadingMaterials documents={classDocuments} title="Class materials:" />
              )}
              {classTopicDocuments.length > 0 && (
                <ReadingMaterials documents={classTopicDocuments} title="Lesson materials:" />
              )}
            </Card>
          )}
        </div>
        <StepReport data={submission} />
      </form>
    </FormProvider>
  )
}

const StepDraftView: React.FC<{ data: SubmissionDto }> = (props) => {
  return (
    <CommentsProvider>
      <StepDraftContent {...props} />
    </CommentsProvider>
  )
}

export { StepDraftView }
