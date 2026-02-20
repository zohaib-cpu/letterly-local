import { Card, CardContent, CardFooter, CardHeader, CardTitle } from 'components/ui/card'
import Tags from 'components/common/form/dialog-form/partials/tags'
import { Button } from 'components/ui/button'
import { DialogClose } from 'components/ui/dialog'
import { SubmitButton } from '../../../../../../../common/form/components/form-btn-submit'
import { SubmissionDto } from '@/services/LetterlyApi'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AssignmentsData } from '../../types'
import { useScope } from '@/hooks/useScope'

export const StepReportDraft: React.FC<{
  data: SubmissionDto
  isFeedback?: boolean
}> = ({ data, isFeedback = false }) => {
  const { dialogData } = useDialogContext<AssignmentsData>()
  const { knowledgePointsGroups } = dialogData
  const { isAdminScope, isLetterlyAdministratorScope, isSuperAdministratorScope } = useScope()
  const isAnyAdmin = isAdminScope || isLetterlyAdministratorScope || isSuperAdministratorScope
  const { submissionType } = data
  // @ts-expect-error API error
  const { submissionTypeUsageType } = submissionType
  const { submissionTypeUsageName } = submissionTypeUsageType

  return (
    <Card className="h-full rounded-md border-l col-span-12 lg:col-span-4 flex flex-col">
      {!isAnyAdmin && (
        <CardHeader className="rounded-t-md px-3 py-6 flex flex-row items-center justify-between bg-secondary-950">
          <CardTitle className="text-white text-base font-black">
            {submissionTypeUsageName === 'DRAFT' ? 'Knowledge Points' : 'Your Feedback'}
          </CardTitle>
        </CardHeader>
      )}
      <CardContent className="px-3">
        <>
          <p className="text-sm py-3 text-gray-500">
            Please find the knowledge points addressed by this assignment.
          </p>
          <div className="space-y-4">
            {/* @ts-expect-error API error */}
            {knowledgePointsGroups?.map((pointGroup) => (
              <Tags
                key={pointGroup.id}
                items={pointGroup.knowledgePoints}
                title={pointGroup.knowledgePointClassificationName}
              />
            ))}
          </div>
        </>
      </CardContent>
      <CardFooter className="px-3 space-x-3 mt-auto">
        {isFeedback ? (
          <>
            <SubmitButton variant="link" id="update" className="p-0 space-x-3 mr-auto">
              Save work
            </SubmitButton>
            <DialogClose asChild>
              <Button variant="outlined">Cancel</Button>
            </DialogClose>
            <SubmitButton>Submit Essay</SubmitButton>
          </>
        ) : (
          <DialogClose asChild>
            <Button variant="outlined">Cancel</Button>
          </DialogClose>
        )}
      </CardFooter>
    </Card>
  )
}
