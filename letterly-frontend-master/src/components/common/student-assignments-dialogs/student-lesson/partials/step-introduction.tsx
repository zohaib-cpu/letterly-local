import React from 'react'
import { DialogClose, DialogDescription } from '@/components/ui/dialog'
import ReadingMaterials from '@/components/common/form/dialog-form/partials/reading-materials'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { StepsDetails } from '../../partials/steps-details'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { Card } from '@/components/ui/card'
import { ViewError } from '@/components/common/view-error/view-error'
import { useStudentAssignmentById } from '@/services/query/useStudentAssignmentById'
import { useOrganization } from '@/hooks/useOrganization'
import { useScope } from '@/hooks/useScope'
import { ViewLoadingAssignmentIntroductionDialog } from '@/components/common/view-loading/view-loading-assignment-introduction-dialog'
import { AssignmentsData } from '../../types'
import { useMarkAsComplete } from '../hooks/useMarkAsComplete'
import { RichTextDisplay } from '@/components/common/rich-text-display/rich-text-display'
import { CircleCheckBig, PencilLine } from 'lucide-react'

export default function StepIntroduction() {
  const { organization } = useOrganization()
  const { isAdminScope } = useScope()
  const { dialogData } =
    useDialogContext<
      Omit<AssignmentsData, 'documents' | 'classDocuments' | 'classTopicDocuments'>
    >()

  const {
    id,
    classTopic,
    class: classData,
    isParentScope,
    assignmentName,
    assignmentInstructions,
    assignmentStatus,
    parentHeaders
  } = dialogData

  const {
    data: assignmentDetails,
    isPending,
    isError,
    error
  } = useStudentAssignmentById([String(id), organization, { headers: parentHeaders }])

  const { handleMarkAsComplete, markAsComplete } = useMarkAsComplete(
    id,
    classTopic?.id,
    Number(classData?.id)
  )

  if (isPending) {
    return <ViewLoadingAssignmentIntroductionDialog />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  const { documents, classDocuments, classTopicDocuments } = assignmentDetails?.rawData || {}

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
      {/* Status Cards for Lessons */}
      {assignmentStatus?.submissionStatusType?.submissionStatusTypeName?.toLowerCase() ===
        'complete' && (
        <Card className="py-4 px-6 bg-green-50 border-green-200">
          <div className="flex items-center gap-3">
            <CircleCheckBig className="w-5 h-5 text-green-600" />
            <div>
              <p className="font-medium text-green-800">Lesson Completed</p>
              <p className="text-sm text-green-600">
                This lesson has been marked as complete.
                {assignmentStatus?.assignmentOverallStatusType?.displayText &&
                  ` Status: ${assignmentStatus.assignmentOverallStatusType.displayText}`}
              </p>
            </div>
          </div>
        </Card>
      )}

      {assignmentStatus?.assignmentOverallStatusType?.assignmentOverallStatus === 'NOT_STARTED' && (
        <Card className="py-4 px-6 bg-blue-50 border-blue-200">
          <div className="flex items-center gap-3">
            <PencilLine className="w-5 h-5 text-blue-600" />
            <div>
              <p className="font-medium text-blue-800">Ready to Begin</p>
              <p className="text-sm text-blue-600">
                This lesson is ready to start. Review the materials above and mark as complete when
                finished.
              </p>
            </div>
          </div>
        </Card>
      )}

      <div className="mt-6 flex justify-end space-x-2">
        <DialogClose asChild>
          <Button type="button" variant="outlined">
            {assignmentStatus?.submissionStatusType?.submissionStatusTypeName?.toLowerCase() ===
            'complete'
              ? 'Close'
              : 'Cancel'}
          </Button>
        </DialogClose>
        {assignmentStatus?.submissionStatusType?.submissionStatusTypeName?.toLowerCase() !==
          'complete' && (
          <Button
            onClick={handleMarkAsComplete}
            disabled={markAsComplete.isPending || isParentScope || isAdminScope}
          >
            Mark as completed
          </Button>
        )}
      </div>
    </>
  )
}
