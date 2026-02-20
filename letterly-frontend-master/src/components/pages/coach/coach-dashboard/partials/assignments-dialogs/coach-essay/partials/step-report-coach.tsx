import React, { useMemo, useState } from 'react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { DialogClose } from '@/components/ui/dialog'
import Tabs from '@/components/common/tabs/tabs'
import { SubmissionDto } from '@/services/LetterlyApi'
import { CommentsFormItems } from '@/components/common/editor/partials/comments-form-items'
import { FormErrorMessages } from '../../../../../../../common/form/components/error-message'
import { KnowledgePointScoreList } from '../../partials/knowledge-point-score-list'
import { StepSkillsCoach } from '../../partials/step-skills-coach'
import { REPORT_COACH_TAB_IDS, ReportCoachTabId, REPORT_COACH_TABS, FORM_FIELD } from '../consts'
import FlagSwitches from './flag-switches'
import { LockKeyhole } from 'lucide-react'
import { SubmitConfirmationPrompt } from '@/components/common/form/dialog-form/partials/submit-confirmation-prompt'
import { CancelConfirmationPrompt } from '@/components/common/form/dialog-form/partials/cancel-confirmation-prompt'
import { DownloadDocxButton } from '@/components/common/editor/partials/generate-raport-button'
import { useFormContext } from 'react-hook-form'
import { Descendant } from 'slate'
import { ScrollArea } from '@/components/ui/scroll-area'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AssignmentsData } from '../../types'

interface TabComponentProps {
  isClosed: boolean
  editorContent: Descendant[]
  submissionType: SubmissionDto['submissionType']
}

const tabComponents: Record<ReportCoachTabId, React.FC<TabComponentProps>> = {
  [REPORT_COACH_TAB_IDS.GRADES]: StepSkillsCoach,
  [REPORT_COACH_TAB_IDS.KNOWLEDGE_POINTS]: KnowledgePointScoreList,
  [REPORT_COACH_TAB_IDS.FEEDBACK]: ({ isClosed, editorContent }) => (
    <>
      <p className="text-sm py-3">Please find the knowledge points addressed by this assignment.</p>
      <DownloadDocxButton content={editorContent} />
      <div className="space-y-4">
        <CommentsFormItems readOnly={isClosed} />
      </div>
    </>
  ),
  [REPORT_COACH_TAB_IDS.FLAGS]: ({ isClosed }) => (
    <>
      <p className="text-sm py-3">This Essay could be now recommended to publication</p>
      <FlagSwitches readOnly={isClosed} />
    </>
  )
}

const TabsSkeleton = () => (
  <div className="pt-3">
    <div className="flex flex-wrap gap-2 mb-4">
      <Skeleton className="h-6 w-20 rounded-t-md" />
      <Skeleton className="h-6 w-32 rounded-t-md" />
      <Skeleton className="h-6 w-16 rounded-t-md" />
      <Skeleton className="h-6 w-12 rounded-t-md" />
    </div>

    <div className="space-y-4 p-4">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-8 w-48" />

      <div className="space-y-2 mt-4">
        {Array.from({ length: 2 }).map((_, index) => (
          <div key={index} className="border rounded-lg p-4 space-y-2">
            <Skeleton className="h-4 w-24" />
            <div className="flex justify-end gap-2">
              <Skeleton className="h-4 w-6" />
              <Skeleton className="h-4 w-6" />
              <Skeleton className="h-4 w-6" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
)

export const ReportCoach: React.FC<{
  data: SubmissionDto
  isFeedback?: boolean
  onSubmit?: () => void
}> = ({ data, isFeedback = false, onSubmit }) => {
  const [showSubmitConfirmation, setShowSubmitConfirmation] = useState<boolean>(false)
  const [showCancelConfirmation, setShowCancelConfirmation] = useState<boolean>(false)
  const { closed, plagiarized, submissionType } = data
  const { dialogData } = useDialogContext<AssignmentsData>()
  const { isAIReprocessing } = dialogData
  const { watch, handleSubmit, formState } = useFormContext()
  const { isSubmitting } = formState
  const editorContent = watch(FORM_FIELD.COACH_ESSAY)

  const tabsData = useMemo(
    () =>
      REPORT_COACH_TABS.map((tab) => {
        const isDisabled = tab.id === 'flags' ? false : plagiarized && closed

        return {
          key: tab.id,
          id: tab.id,
          label: (
            <div className="flex gap-1 items-center">
              {isDisabled && <LockKeyhole className="w-4 h-4" />}
              {tab.label}
            </div>
          ),
          isDisabled,
          content: (
            <ScrollArea className="h-[calc(100dvh-470px)] pr-2">
              {React.createElement(tabComponents[tab.id], {
                isClosed: closed,
                editorContent,
                submissionType: submissionType
              })}
            </ScrollArea>
          )
        }
      }),
    [closed, plagiarized]
  )

  const renderCancelButton = () => {
    if (closed) {
      return (
        <DialogClose asChild>
          <Button variant="outlined" disabled={isAIReprocessing}>
            Cancel
          </Button>
        </DialogClose>
      )
    } else {
      return (
        <Button
          variant="outlined"
          onClick={() => setShowCancelConfirmation(true)}
          disabled={isAIReprocessing}
        >
          Cancel
        </Button>
      )
    }
  }

  return (
    <Card className="h-full rounded-md border-l col-span-12 lg:col-span-4 flex flex-col">
      <CardHeader className="rounded-t-md px-3 py-6 flex flex-row items-center justify-between bg-secondary-950">
        <CardTitle className="text-white text-base font-black">Your Report</CardTitle>
      </CardHeader>
      <CardContent className="px-3">
        {isAIReprocessing ? (
          <TabsSkeleton />
        ) : (
          <Tabs tabs={tabsData} className="pt-3" size="small" variant="arrows" />
        )}
      </CardContent>
      <CardFooter className="mt-auto px-3 space-x-3 flex-col">
        <div className="flex w-full gap-4">
          {isFeedback ? (
            <DialogClose asChild>
              <Button variant="outlined" disabled={isAIReprocessing}>
                Cancel
              </Button>
            </DialogClose>
          ) : showSubmitConfirmation ? (
            <SubmitConfirmationPrompt
              onBack={() => setShowSubmitConfirmation(false)}
              onConfirm={() => {
                if (onSubmit && !isSubmitting) {
                  handleSubmit(onSubmit)()
                }
              }}
              isSubmitting={isSubmitting}
            />
          ) : showCancelConfirmation ? (
            <CancelConfirmationPrompt
              onBack={() => setShowCancelConfirmation(false)}
              onSaveComplete={() => setShowCancelConfirmation(false)}
            />
          ) : (
            <>
              {!closed && (
                <SubmitButton
                  variant="link"
                  id="update"
                  className="p-0 space-x-3 mr-auto"
                  disabled={isAIReprocessing}
                >
                  Save work
                </SubmitButton>
              )}
              {renderCancelButton()}
              {!closed && (
                <Button
                  onClick={() => setShowSubmitConfirmation(true)}
                  type="button"
                  disabled={isAIReprocessing || isSubmitting}
                >
                  Submit
                </Button>
              )}
            </>
          )}
        </div>
        {!closed && (
          <div className="mt-2">
            <FormErrorMessages />
          </div>
        )}
      </CardFooter>
    </Card>
  )
}
