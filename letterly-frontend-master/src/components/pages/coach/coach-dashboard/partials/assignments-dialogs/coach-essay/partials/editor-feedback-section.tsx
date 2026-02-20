import { FormTextEditor } from '@/components/common/form/components/form-text-editor'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import {
  Edit,
  Maximize2,
  MessageSquare,
  Minimize2,
  ChevronDown,
  Sparkles,
  RefreshCw
} from 'lucide-react'
import { FORM_FIELD } from '../consts'
import { useEffect, useState } from 'react'
import { EditorMode } from '@/components/common/editor/types'
import { COLOR_PICKER_COLORS } from '@/components/common/editor/consts'
import { FeedbackKnowledgePointDto } from '@/services/LetterlyApi'
import { useEssayReprocessSubmission } from '../hooks/useEssayReprocessSubmission'
import { Skeleton } from '@/components/ui/skeleton'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AssignmentsData, RetryOption } from '../../types'
import { cn } from '@/utils/cn'

type ToggleEditorMode = Exclude<EditorMode, 'readOnly'>

interface EditorFeedbackSectionProps {
  isMaximizedEditor: boolean
  toggleEditorSize: () => void
  editorHeight?: number
  closed: boolean
  initialAIComments?: FeedbackKnowledgePointDto[]
  submissionId?: number
  assignmentId?: number
  classTopicId?: number
  classId?: number
  studentId?: number
}

export const EditorFeedbackSection: React.FC<EditorFeedbackSectionProps> = ({
  isMaximizedEditor,
  toggleEditorSize,
  editorHeight,
  closed,
  initialAIComments,
  submissionId,
  assignmentId,
  classTopicId,
  classId,
  studentId
}) => {
  const [currentMode, setCurrentMode] = useState<ToggleEditorMode>('commentOnly')
  const { updateDialogData, dialogData } = useDialogContext<AssignmentsData>()

  const toggleMode = () => {
    setCurrentMode((prev) => (prev === 'editor' ? 'commentOnly' : 'editor'))
  }

  const canRetryAI = submissionId && assignmentId && classTopicId && classId && studentId

  const { handleSubmit: handleRetryAI, isPending } = useEssayReprocessSubmission(
    submissionId!,
    assignmentId!,
    classTopicId!,
    classId!,
    studentId!
  )

  const handleRetryWithOption = async (option: RetryOption) => {
    if (!canRetryAI) {
      console.error('Missing required IDs for retry AI')
      return
    }

    try {
      updateDialogData({
        retryFlags: undefined,
        retryOption: undefined,
        retryResult: undefined
      })

      const result = await handleRetryAI()

      updateDialogData({
        retryOption: option,
        retryFlags: {
          clearAll: option === 'clearAll',
          preserveCoach: option === 'preserveCoach'
        },
        retryResult: result.data as unknown as FeedbackKnowledgePointDto[]
      })
    } catch (error) {
      console.error('Error during AI retry:', error)
    }
  }

  useEffect(() => {
    if (dialogData?.isAIReprocessing !== isPending) {
      updateDialogData({ isAIReprocessing: isPending })
    }
  }, [isPending])

  return (
    <div className="relative flex flex-col">
      <div className="flex gap-4 justify-end items-center">
        {!closed && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                className={cn(
                  'relative px-4 py-2 h-8 rounded-lg text-sm transition-all duration-500 ease-out flex items-center gap-2 group overflow-hidden ai-gradient-animated text-white shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 hover:scale-105 disabled:text-white'
                )}
                disabled={!canRetryAI || isPending}
              >
                {isPending ? (
                  <RefreshCw
                    className={cn('h-4 w-4 animate-spin text-white group-hover:text-white')}
                  />
                ) : (
                  <Sparkles
                    className={cn(
                      'h-4 w-4 transition-all duration-300 text-white/90 group-hover:text-white group-hover:drop-shadow-sm'
                    )}
                  />
                )}
                <span>{isPending ? 'Processing...' : 'Re-run AI'}</span>
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-64 p-2 shadow-xl border border-gray-200 bg-white backdrop-blur-sm"
            >
              <DropdownMenuItem
                onClick={() => handleRetryWithOption('clearAll')}
                className="flex flex-col items-start p-3 rounded-lg hover:bg-others-red-light cursor-pointer transition-all duration-200 border border-transparent hover:border-others-red hover:shadow-sm"
              >
                <div className="text-sm font-semibold text-others-red-dark flex items-center gap-2">
                  🔄 Clear All Progress
                </div>
                <div className="text-xs text-others-red mt-1">
                  Reset both AI feedback and coach progress
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleRetryWithOption('preserveCoach')}
                className="flex flex-col items-start p-3 rounded-lg hover:bg-others-blue-light cursor-pointer mt-2 transition-all duration-200 border border-transparent hover:border-others-blue hover:shadow-sm"
              >
                <div className="text-sm font-semibold text-others-blue-dark flex items-center gap-2">
                  💡 Preserve Coach Progress
                </div>
                <div className="text-xs text-others-blue mt-1">
                  Keep coach feedback, regenerate only AI comments
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        <Button
          variant="icon"
          type="button"
          className="p-0 w-fit"
          onClick={toggleEditorSize}
          title="Toggle editor size"
          disabled={isPending}
        >
          {isMaximizedEditor ? <Minimize2 /> : <Maximize2 />}
        </Button>
        {!closed && (
          <Button
            type="button"
            variant="icon"
            className="p-0 w-fit"
            onClick={toggleMode}
            title={`Switch to ${currentMode === 'editor' ? 'comment' : 'editor'} mode`}
            disabled={isPending}
          >
            {currentMode === 'editor' ? <MessageSquare /> : <Edit />}
          </Button>
        )}
      </div>
      {isPending ? (
        <div
          className="space-y-4 p-4 border rounded-lg overflow-y-clip"
          {...(editorHeight && {
            style: { height: `${editorHeight}px`, maxHeight: `${editorHeight}px` }
          })}
        >
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-2/3" />
          </div>
          <Skeleton className="h-6 w-1/3" />
        </div>
      ) : (
        <FormTextEditor
          retryFlags={dialogData?.retryFlags}
          updatedAIComments={dialogData?.retryResult}
          retryOption={dialogData?.retryOption}
          initialAIComments={initialAIComments}
          name={FORM_FIELD.COACH_ESSAY}
          mode={closed ? 'readOnly' : currentMode}
          editorHeight={editorHeight}
          customDefaultColors={{
            defaultTextColor: COLOR_PICKER_COLORS.red,
            forceStrikethroughColor: COLOR_PICKER_COLORS.red
          }}
        />
      )}
    </div>
  )
}
