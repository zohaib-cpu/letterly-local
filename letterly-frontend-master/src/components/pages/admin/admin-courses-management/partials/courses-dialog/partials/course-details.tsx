import { CourseDto } from '@/services/LetterlyApi'
import { Button } from '@/components/ui/button'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { format } from 'date-fns'

export const CourseDetails: React.FC = () => {
  const { dialogData, handleClose } = useDialogContext<CourseDto>()

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        <div>
          <p className="text-gray-600 mb-1">Course Name</p>
          <p className="text-lg truncate">{dialogData.courseName}</p>
        </div>
        <div>
          <p className="text-gray-600 mb-1">Language</p>
          <p className="text-lg">{dialogData.language?.languageName}</p>
        </div>
        <div>
          <p className="text-gray-600 mb-1">Cost (USD)</p>
          <p className="text-lg">${dialogData.costUSD}</p>
        </div>
        <div>
          <p className="text-gray-600 mb-1">Program</p>
          <p className="text-lg">{dialogData.program?.programName}</p>
        </div>
        <div>
          <p className="text-gray-600 mb-1">Owning Course</p>
          <p className="text-lg">{dialogData.owningCourse?.courseName}</p>
        </div>
      </div>

      <div className="border-t border-gray-200 pt-4">
        <p className="text-gray-600">Subscription: {dialogData.subscription ? 'Yes' : 'No'}</p>
      </div>

      {(dialogData.subscriptionFrom || dialogData.subscriptionTo) && (
        <div className="space-y-1">
          <p className="text-gray-600">Subscription date range:</p>
          <div className="flex flex-col">
            {dialogData.subscriptionFrom && (
              <span>From: {format(new Date(dialogData.subscriptionFrom), 'dd/MM/yyyy')}</span>
            )}
            {dialogData.subscriptionTo && (
              <span>To: {format(new Date(dialogData.subscriptionTo), 'dd/MM/yyyy')}</span>
            )}
          </div>
        </div>
      )}

      <div className="flex justify-end pt-4">
        <Button variant="outlined" type="button" onClick={() => handleClose()}>
          Close
        </Button>
      </div>
    </div>
  )
}
