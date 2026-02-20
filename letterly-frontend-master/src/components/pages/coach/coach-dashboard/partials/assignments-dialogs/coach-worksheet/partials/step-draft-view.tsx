import { AssignmentsData } from '../../types'
import { StepReportDraft } from './step-report-draft'
import { StepsDetails } from '../../partials/steps-details'
import { ScrollArea } from '@/components/ui/scroll-area'
import { SubmissionDto } from '@/services/LetterlyApi'
import { RichTextDisplay } from '@/components/common/rich-text-display/rich-text-display'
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

const StepDraftContent: React.FC<{ data: SubmissionDto }> = (props) => {
  const { dialogData } = useDialogContext<AssignmentsData>()
  const { data } = props
  const { submissionAt, documents, closed } = data
  const { assignmentInstructions, classDocuments, classTopicDocuments } = dialogData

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
      <StepReportDraft data={data} />
    </div>
  )
}

export const StepDraftView: React.FC<{
  data: SubmissionDto
}> = (props) => {
  return <StepDraftContent {...props} />
}
