import React, { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { cn } from '@/utils/cn'
import { Pencil, Save, Trash2, X } from 'lucide-react'
import { KnowledgePointDto } from '@/services/LetterlyApi'
import { KnowledgePointSelect } from '@/components/common/editor/partials/knowledge-point-select'

interface KnowledgePointScoreProps {
  initialKnowledgePointId: string
  initialGrade: number
  onSave: (oldKnowledgePointId: string, newKnowledgePointId: string, grade: number) => void
  onDelete: () => void
  availableKnowledgePoints: KnowledgePointDto[]
  initialEditState: boolean
  readonly: boolean
}

export const SCORE_VALUES = 10

const ScoreBullets: React.FC<{ value: number; onChange: (value: string) => void }> = ({
  value,
  onChange
}) => {
  const [hoverValue, setHoverValue] = useState<number | null>(null)

  const handleClick = (index: number): void => {
    const newValue = index + 1
    if (newValue === value) {
      onChange('0')
    } else {
      onChange(newValue.toString())
    }
  }

  return (
    <div className="flex items-center space-x-2">
      <div className="flex items-center">
        {[...Array(SCORE_VALUES)].map((_, index: number) => {
          const isActive = hoverValue !== null ? index < hoverValue : index < value

          return (
            <div
              key={index}
              className="cursor-pointer"
              onClick={() => handleClick(index)}
              onMouseEnter={() => setHoverValue(index + 1)}
              onMouseLeave={() => setHoverValue(null)}
            >
              <svg
                className={`w-4 h-4 mr-[1px] ${
                  isActive ? 'fill-others-green text-others-green' : 'fill-none stroke-others-green'
                }`}
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="12" r="10" strokeWidth="2" />
              </svg>
            </div>
          )
        })}
      </div>
      <span className="ml-2">
        {value} / {SCORE_VALUES}
      </span>
    </div>
  )
}

export const KnowledgePointScore: React.FC<KnowledgePointScoreProps> = ({
  initialKnowledgePointId,
  initialGrade,
  onSave,
  onDelete,
  availableKnowledgePoints,
  initialEditState,
  readonly
}) => {
  const [isEditing, setIsEditing] = useState<boolean>(initialEditState)
  const [knowledgePointId, setKnowledgePointId] = useState<string>(initialKnowledgePointId)
  const [grade, setGrade] = useState<number>(initialGrade)

  const currentKnowledgePoint = useMemo(() => {
    return availableKnowledgePoints.find((point) => point.id.toString() === knowledgePointId)
  }, [availableKnowledgePoints, knowledgePointId])

  const handleEdit = (): void => setIsEditing(true)
  const handleScoreChange = (value: string): void => setGrade(Number(value))

  const handleSave = (): void => {
    onSave(initialKnowledgePointId, knowledgePointId, grade)
    setIsEditing(false)
  }

  const handleCancel = (): void => {
    setKnowledgePointId(initialKnowledgePointId)
    setGrade(initialGrade)
    setIsEditing(false)
  }

  return (
    <Card className={cn({ 'border-primary': isEditing })}>
      {!isEditing ? (
        <CardHeader className="flex flex-row space-y-0 justify-between w-full p-2 text-sm">
          <div className="flex flex-col text-gray-500">
            <span>{currentKnowledgePoint && currentKnowledgePoint.knowledgePointName}</span>
            <span>
              Score:{' '}
              <span
                className={cn({
                  'text-others-green': grade > 5,
                  'text-others-yellow': grade > 3 && grade <= 5,
                  'text-others-red': grade <= 3
                })}
              >
                {grade}/10
              </span>
            </span>
          </div>
          {!readonly && (
            <div className="flex">
              <Button type="button" variant="ghost" size="icon" onClick={handleEdit}>
                <Pencil className="h-4 w-4" />
              </Button>
              <Button type="button" variant="ghost" size="icon" onClick={onDelete}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          )}
        </CardHeader>
      ) : (
        <CardContent className="p-2 space-y-2">
          <KnowledgePointSelect
            value={knowledgePointId}
            onValueChange={setKnowledgePointId}
            knowledgePoints={availableKnowledgePoints}
          />
          <ScoreBullets value={grade} onChange={handleScoreChange} />
          <div className="flex justify-start space-x-2">
            <Button variant="ghost" size="icon" onClick={handleSave} type="button">
              <Save className="h-4 w-4 text-secondary" />
            </Button>
            <Button type="button" variant="ghost" size="icon" onClick={handleCancel}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      )}
    </Card>
  )
}
