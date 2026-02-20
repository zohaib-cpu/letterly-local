import React, { useMemo, useState } from 'react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { DialogClose } from '@/components/ui/dialog'
import Tabs from '@/components/common/tabs/tabs'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { SubmissionDto } from '@/services/LetterlyApi'
import { FormErrorMessages } from '../../../../../../../common/form/components/error-message'
import { KnowledgePointScoreList } from '../../partials/knowledge-point-score-list'
import { StepSkillsCoach } from '../../partials/step-skills-coach'
import { REPORT_COACH_TAB_IDS, ReportCoachTabId, REPORT_COACH_TABS } from '../consts'
import FlagSwitches from './flag-switches'
import { LockKeyhole } from 'lucide-react'
import { SubmitConfirmationPrompt } from '@/components/common/form/dialog-form/partials/submit-confirmation-prompt'
import { CancelConfirmationPrompt } from '@/components/common/form/dialog-form/partials/cancel-confirmation-prompt'
import { useFormContext } from 'react-hook-form'

interface TabComponentProps {
  isClosed: boolean
}

const tabComponents: Record<ReportCoachTabId, React.FC<TabComponentProps>> = {
  [REPORT_COACH_TAB_IDS.GRADES]: StepSkillsCoach,
  [REPORT_COACH_TAB_IDS.KNOWLEDGE_POINTS]: ({ isClosed }) => (
    <KnowledgePointScoreList isClosed={isClosed} />
  ),
  [REPORT_COACH_TAB_IDS.FLAGS]: ({ isClosed }) => (
    <>
      <p className="text-sm py-3">This Essay could be now recommended to publication</p>
      <FlagSwitches readOnly={isClosed} />
    </>
  )
}

export const ReportCoach: React.FC<{
  data: SubmissionDto
  isFeedback?: boolean
  onSubmit?: () => void
}> = ({ data, isFeedback = false, onSubmit }) => {
  const [showSubmitConfirmation, setShowSubmitConfirmation] = useState<boolean>(false)
  const [showCancelConfirmation, setShowCancelConfirmation] = useState<boolean>(false)
  const { closed, plagiarized } = data
  const { handleSubmit, formState } = useFormContext()
  const { isSubmitting } = formState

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
          content: React.createElement(tabComponents[tab.id], {
            isClosed: closed
          })
        }
      }),
    [closed, plagiarized]
  )

  const renderCancelButton = () => {
    if (closed) {
      return (
        <DialogClose asChild>
          <Button variant="outlined">Cancel</Button>
        </DialogClose>
      )
    } else {
      return (
        <Button variant="outlined" onClick={() => setShowCancelConfirmation(true)}>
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
        <Tabs tabs={tabsData} className="pt-3" size="small" variant="arrows" />
      </CardContent>
      <CardFooter className="mt-auto px-3 space-x-3 flex-col">
        <div className="flex w-full gap-4">
          {isFeedback ? (
            <DialogClose asChild>
              <Button variant="outlined">Cancel</Button>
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
                <SubmitButton variant="link" id="update" className="p-0 space-x-3 mr-auto">
                  Save work
                </SubmitButton>
              )}
              {renderCancelButton()}
              {!closed && (
                <Button
                  onClick={() => setShowSubmitConfirmation(true)}
                  type="button"
                  disabled={isSubmitting}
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
