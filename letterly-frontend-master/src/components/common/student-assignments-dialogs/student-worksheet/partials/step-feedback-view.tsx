import React from 'react'
import { StepReport } from '../../partials/step-report'
import { StepsDetails } from '../../partials/steps-details'
import { ScrollArea } from '@/components/ui/scroll-area'
import { RichTextDisplay } from '@/components/common/rich-text-display/rich-text-display'
import { SubmissionDto } from '@/services/LetterlyApi'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AssignmentsData } from '../../types'
import { Card } from '@/components/ui/card'
import ReadingMaterials from '@/components/common/form/dialog-form/partials/reading-materials'
import { useFormData } from '@/components/common/form/dialog-form/form-data-provider'
import WordIcon from 'assets/word-icon.svg'
import { format } from 'date-fns'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'
import { CommentsProvider } from '@/components/common/editor/partials/comments-provider'

const StepFeedbackContent: React.FC<{ data: SubmissionDto }> = (props) => {
  const { dialogData } = useDialogContext<AssignmentsData>()
  const { dataContext } = useFormData<SubmissionDto>()
  const { data } = props
  const { assignmentInstructions, classDocuments, classTopicDocuments } = dialogData
  const { documents, submissionAt } = data
  const filteredContextData = (dataContext || [])
    .filter(
      // @ts-expect-error -- types error
      (item) => item.submissionType?.submissionTypeUsageType?.submissionTypeUsageName !== 'FEEDBACK'
    )
    .toReversed()
  const { documents: studentDocuments = [], submissionAt: studentSubmissionAt = null } =
    // @ts-expect-error -- api error
    filteredContextData[data?.submissionType?.round - 1] || {}

  return (
    <div className="grid grid-cols-12 gap-6">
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
        {(documents.length > 0 && submissionAt) ||
        (studentDocuments.length > 0 && studentSubmissionAt) ? (
          <Card className="py-4 px-6 space-y-3">
            {documents.length > 0 && submissionAt && (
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
      <StepReport data={data} isFeedback />
    </div>
  )
}

const StepFeedbackView: React.FC<{ data: SubmissionDto }> = (props) => {
  const { dialogData } = useDialogContext<AssignmentsData>()

  return (
    <CommentsProvider knowledgePoints={dialogData.mergedGlobalKnowledgePoints}>
      <StepFeedbackContent {...props} />
    </CommentsProvider>
  )
}

export { StepFeedbackView }
