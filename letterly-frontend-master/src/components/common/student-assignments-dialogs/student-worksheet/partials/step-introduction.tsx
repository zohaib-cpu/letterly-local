import React, { useEffect } from 'react'
import { useStepIntroduction } from '../../hooks/useStepIntroduction'
import { DialogClose, DialogDescription } from '@/components/ui/dialog'
import ReadingMaterials from '@/components/common/form/dialog-form/partials/reading-materials'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { StepsDetails } from '../../partials/steps-details'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AssignmentsData } from '../../types'
import { Card } from '@/components/ui/card'
import { ViewError } from '@/components/common/view-error/view-error'
import { useAssignmentById } from '@/services/query/useAssignmentById'
import { useOrganization } from '@/hooks/useOrganization'
import { ViewLoadingAssignmentIntroductionDialog } from '@/components/common/view-loading/view-loading-assignment-introduction-dialog'
import { RichTextDisplay } from '@/components/common/rich-text-display/rich-text-display'

export default function StepIntroduction() {
  const { organization } = useOrganization()
  const { dialogData, updateDialogData } = useDialogContext<AssignmentsData>()
  const { id, assignmentDataFetched, parentHeaders } = dialogData

  const {
    data: assignmentDetails,
    isPending,
    isError,
    error,
    isSuccess
  } = useAssignmentById([String(id), organization, { headers: parentHeaders }])

  useEffect(() => {
    if (isSuccess && !assignmentDataFetched) {
      const raw = (assignmentDetails as any).rawData || {}
      updateDialogData({
        ...raw,
        assignmentStatus: dialogData.assignmentStatus || raw.assignmentStatus,
        maxRounds: Number(raw.maxRounds ?? dialogData.maxRounds),
        assignmentDataFetched: true
      })
    }
  }, [
    isSuccess,
    assignmentDataFetched,
    assignmentDetails,
    updateDialogData,
    dialogData.assignmentStatus,
    dialogData.maxRounds
  ])

  const {
    assignmentInstructions,
    assignmentName,
    shouldCreateNewSubmission,
    handleBegin,
    newDraft
  } = useStepIntroduction()

  if (isPending || !assignmentDataFetched) {
    return <ViewLoadingAssignmentIntroductionDialog />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  const { documents, classDocuments, classTopicDocuments } = dialogData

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
        <ReadingMaterials title="Assignment materials:" documents={documents} />
        {(classDocuments?.length > 0 || classTopicDocuments?.length > 0) && (
          <Card className="py-4 px-6 space-y-3">
            <ReadingMaterials documents={classDocuments} title="Class materials:" />
            <ReadingMaterials documents={classTopicDocuments} title="Lesson materials:" />
          </Card>
        )}
      </div>
      <div className="mt-6 flex justify-end space-x-2">
        <DialogClose asChild>
          <Button type="button" variant="outlined">
            Cancel
          </Button>
        </DialogClose>
        <Button onClick={handleBegin} disabled={newDraft.createNewDraft.isPending}>
          {shouldCreateNewSubmission ? 'New Draft' : 'Begin'}
        </Button>
      </div>
    </>
  )
}
