import React from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { KnowledgePointSelect } from '@/components/common/editor/partials/knowledge-point-select'
import { KnowledgePointDto } from '@/services/LetterlyApi'
import { SCORE_VALUES } from './knowledge-score-item'

interface AddKnowledgePointDialogProps {
  isOpen: boolean
  onClose: () => void
  onSave: (knowledgePointId: string, grade: number) => void
  availableKnowledgePoints: KnowledgePointDto[]
}

export const AddKnowledgePointDialog: React.FC<AddKnowledgePointDialogProps> = ({
  isOpen,
  onClose,
  onSave,
  availableKnowledgePoints
}) => {
  const [selectedKnowledgePointId, setSelectedKnowledgePointId] = React.useState<string>('')
  const [selectedGrade, setSelectedGrade] = React.useState<number>(0)

  const handleSave = () => {
    if (selectedKnowledgePointId && selectedGrade !== undefined) {
      onSave(selectedKnowledgePointId, selectedGrade)
      handleClose()
    }
  }

  const handleClose = () => {
    onClose()
    // Reset form state
    setSelectedKnowledgePointId('')
    setSelectedGrade(0)
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Add Knowledge Point</DialogTitle>
          <DialogDescription className="sr-only">
            Select a knowledge point to add to the assignment
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <KnowledgePointSelect
            value={selectedKnowledgePointId}
            onValueChange={setSelectedKnowledgePointId}
            knowledgePoints={availableKnowledgePoints}
          />
          <Select
            value={selectedGrade.toString()}
            onValueChange={(value) => setSelectedGrade(Number(value))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select score" />
            </SelectTrigger>
            <SelectContent className="max-h-60 overflow-auto">
              {Array.from({ length: SCORE_VALUES + 1 }, (_, i) => (
                <SelectItem
                  isCheckVisible={false}
                  value={i.toString()}
                  key={i}
                  className={`select-none py-2 pl-3 pr-9 ${selectedGrade === i && 'font-semibold'}`}
                >
                  <div className="flex items-center">
                    <span className="flex items-center mr-2">
                      {[...Array(SCORE_VALUES)].map((_, index) => (
                        <svg
                          key={index}
                          className={`w-4 h-4 mr-[1px] ${
                            index < i
                              ? 'fill-others-green text-others-green'
                              : 'fill-none stroke-others-green'
                          }`}
                          viewBox="0 0 24 24"
                        >
                          <circle cx="12" cy="12" r="10" strokeWidth="2" />
                        </svg>
                      ))}
                    </span>
                    <span>
                      {i} / {SCORE_VALUES}
                    </span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <DialogFooter>
          <Button variant="outlined" onClick={handleClose}>
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={!selectedKnowledgePointId || selectedGrade === undefined}
          >
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
