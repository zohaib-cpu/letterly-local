import { ProgramDto } from '@/services/LetterlyApi'
import { useDialogContext } from '../../../../../../common/form/dialog-form/dialog-provider'
import { Button } from '@/components/ui/button'

export const ProgramDetails: React.FC = () => {
  const { dialogData, handleClose } = useDialogContext<ProgramDto>()

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        <div>
          <p className="text-gray-600 mb-1">Program Name</p>
          <p className="text-lg">{dialogData.programName}</p>
        </div>
        <div>
          <p className="text-gray-600 mb-1">Language</p>
          <p className="text-lg">{dialogData.language?.languageName}</p>
        </div>
        <div>
          <p className="text-gray-600 mb-1">Cost (USD)</p>
          <p className="text-lg">${dialogData.costUSD}</p>
        </div>
      </div>

      <div className="border-t border-gray-200 pt-4">
        <p className="text-gray-600">Subscription: {dialogData.subscription ? 'Yes' : 'No'}</p>
      </div>

      <div className="flex justify-end pt-4">
        <Button variant="outlined" type="button" onClick={() => handleClose()}>
          Close
        </Button>
      </div>
    </div>
  )
}
