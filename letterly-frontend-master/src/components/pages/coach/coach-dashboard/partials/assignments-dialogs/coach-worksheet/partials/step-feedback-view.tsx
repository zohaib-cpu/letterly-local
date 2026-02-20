import React from 'react'
import { FormProvider } from 'react-hook-form'
import { AssignmentsData } from '../../types'
import { FORM_FIELD } from '../consts'
import { useSubmitCoachWorksheet } from '../hooks/useSubmitCoachWorksheet'
import { StepsDetails } from '../../partials/steps-details'
import { ScrollArea } from '@/components/ui/scroll-area'
import { SubmissionDto } from '@/services/LetterlyApi'
import { RichTextDisplay } from '@/components/common/rich-text-display/rich-text-display'
import { ReportCoach } from './step-report-coach'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { Card } from '@/components/ui/card'
import ReadingMaterials from '@/components/common/form/dialog-form/partials/reading-materials'
import { format } from 'date-fns'
import WordIcon from 'assets/word-icon.svg'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'
import { FormFileUpload } from '@/components/common/form/components/file-upload-field'
import { useFeedbackForm } from '../hooks/useFeedbackForm'

const FeedbackContent: React.FC<{ data: SubmissionDto }> = ({ data }) => {
  const { dialogData } = useDialogContext<AssignmentsData>()
  const {
    assignmentInstructions,
    id,
    classTopic,
    class: classData,
    rubricTypes,
    classDocuments,
    classTopicDocuments,
    assignmentStatus,
    maxRounds
  } = dialogData

  const { user, latestFeedback } = assignmentStatus
  // @ts-expect-error - api type
  const currentRound = latestFeedback?.submissionType?.round

  const { form, submission, setSubmission, previousSubmissions } = useFeedbackForm(
    data,
    maxRounds,
    currentRound,
    rubricTypes
  )

  const onSubmit = useSubmitCoachWorksheet(
    form,
    id,
    classTopic.id,
    classData.id ?? 0,
    user.id,
    setSubmission
  )

  const { documents, submissionAt, closed } = submission

  const { documents: studentDocuments = [], submissionAt: studentSubmissionAt = null } =
    // @ts-expect-error - api
    previousSubmissions[submission?.submissionType?.round - 1] || {}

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
                      <RichTextDisplay content={assignmentInstructions} className="text-sm" />
                    </div>
                  </ScrollArea>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          )}
          {!closed && (
            <FormFileUpload
              name={FORM_FIELD.COACH_WORKSHEET}
              initialFiles={documents}
              accept={{
                'application/msword': ['.doc'],
                'application/vnd.openxmlformats-officedocument.wordprocessingml.document': [
                  '.docx'
                ],
                'application/pdf': ['.pdf']
              }}
              multiple
              isDownloadableSwitch={false}
            />
          )}
          {(closed && documents.length > 0 && submissionAt) ||
          (studentDocuments.length > 0 && studentSubmissionAt) ? (
            <Card className="py-4 px-6 space-y-3">
              {closed && documents.length > 0 && submissionAt && (
                <ReadingMaterials
                  documents={documents}
                  title={`Coach feedback: ${format(new Date(submissionAt), 'MMMM d, yyyy h:mm a')}`}
                  titleVariant="large"
                  icon={<WordIcon className="h-8 w-8" />}
                />
              )}
              {studentDocuments.length > 0 && studentSubmissionAt && (
                <ReadingMaterials
                  documents={studentDocuments}
                  title={`Student submission: ${format(new Date(studentSubmissionAt), 'MMMM d, yyyy h:mm a')}`}
                  titleVariant="large"
                  icon={<WordIcon className="h-8 w-8" />}
                />
              )}
            </Card>
          ) : null}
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
        <ReportCoach data={submission} onSubmit={onSubmit} />
      </form>
    </FormProvider>
  )
}

export const StepFeedbackView: React.FC<{
  data: SubmissionDto
}> = (props) => {
  return <FeedbackContent {...props} />
}
