import { DialogClose, DialogDescription } from 'components/ui/dialog'
import ReadingMaterials from 'components/common/form/dialog-form/partials/reading-materials'
import { Button } from 'components/ui/button'
import { ScrollArea } from 'components/ui/scroll-area'
import { StepsDetails } from '../../partials/steps-details'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AssignmentsData } from '../../types'
import { useSubmitCreateNewSubmission } from '../../hooks/useSubmitCreateNewSubmission'
import { Card } from '@/components/ui/card'
import { filterDocuments } from '@/utils/filterDocuments'
import { RichTextDisplay } from '@/components/common/rich-text-display/rich-text-display'

export default function StepIntroduction() {
  const { dialogData, handleNext } = useDialogContext<AssignmentsData>()

  const {
    assignmentInstructions,
    assignmentName,
    assignmentStatus,
    documents,
    classDocuments,
    classTopicDocuments,
    id,
    class: classData,
    classTopic
  } = dialogData
  const { latestFeedback, latestSubmission, user } = assignmentStatus
  const { studentDocuments, coachDocuments } = filterDocuments(documents)
  const { studentDocuments: studentClassDocuments, coachDocuments: coachClassDocuments } =
    filterDocuments(classDocuments)
  const { studentDocuments: studentClassTopicDocuments, coachDocuments: coachClassTopicDocuments } =
    filterDocuments(classTopicDocuments)

  const shouldCreateNewFeedback =
    // when we already have a submission and it is processed by AI
    latestSubmission && latestSubmission.closed && latestSubmission.processing === true
      ? true
      : // when we already have a submission and it has not been processed by AI
        latestSubmission &&
          latestSubmission.closed &&
          latestSubmission.processing === false &&
          // If no feedback exists OR feedback is from earlier round
          (!latestFeedback ||
            // @ts-expect-error - api error
            latestFeedback?.submissionType?.round < latestSubmission?.submissionType?.round)
        ? true
        : false

  const newFeedback = useSubmitCreateNewSubmission(id, classData.id!, classTopic.id, user.id)

  const handleBegin = async () => {
    if (shouldCreateNewFeedback) {
      await newFeedback.handleCreateDraft()
    }
    handleNext()
  }

  return (
    <>
      <DialogDescription className="sr-only">{assignmentName}</DialogDescription>
      <div className="flex flex-wrap gap-4">
        <StepsDetails />
      </div>
      {assignmentInstructions && (
        <div className="space-y-4">
          <ScrollArea className="h-[200px] w-full rounded-md border p-4">
            <div className="space-y-4 sm:space-y-6">
              <RichTextDisplay content={assignmentInstructions} className="text-sm" />
            </div>
          </ScrollArea>
        </div>
      )}
      <div className="space-y-6">
        <ReadingMaterials title="Assignment Coach materials:" documents={coachDocuments} />
        <ReadingMaterials title="Assignment Student materials:" documents={studentDocuments} />
        {(classDocuments.length > 0 || classTopicDocuments.length > 0) && (
          <Card className="py-4 px-6 space-y-3">
            <ReadingMaterials documents={studentClassDocuments} title="Student Class materials:" />
            <ReadingMaterials documents={coachClassDocuments} title="Coach Class materials:" />
            <ReadingMaterials
              documents={studentClassTopicDocuments}
              title="Student Lesson materials:"
            />
            <ReadingMaterials
              documents={coachClassTopicDocuments}
              title="Coach Lesson materials:"
            />
          </Card>
        )}
      </div>
      <div className="mt-6 flex justify-end space-x-2">
        <DialogClose asChild>
          <Button type="button" variant="outlined">
            Cancel
          </Button>
        </DialogClose>
        {((latestSubmission && latestSubmission.closed) ||
          // @ts-expect-error -- api error
          latestSubmission?.submissionType?.round > 1) && (
          <Button onClick={handleBegin} disabled={newFeedback.createNewDraft.isPending}>
            {shouldCreateNewFeedback ? 'New feedback' : 'Begin'}
          </Button>
        )}
      </div>
    </>
  )
}
