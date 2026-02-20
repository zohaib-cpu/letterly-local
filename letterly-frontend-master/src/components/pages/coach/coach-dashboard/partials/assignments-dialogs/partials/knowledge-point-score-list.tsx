import React, { useEffect, useCallback, useState } from 'react'
import { KnowledgePointScore } from './knowledge-score-item'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AssignmentsData, KnowledgePointScoreListProps, FEEDBACK_SOURCE_IDS } from '../types'
import { AddKnowledgePointDialog } from './add-knowledge-point-dialog'
import { useKnowledgePointScores } from './hooks/use-knowledge-point-scores'
import { FORM_FIELD, FORM_FIELD_NAMES } from '../coach-essay/consts'
import { KnowledgePointDto } from '@/services/LetterlyApi'

export const KnowledgePointScoreList: React.FC<KnowledgePointScoreListProps> = ({ isClosed }) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const { dialogData } = useDialogContext<AssignmentsData>()
  const { mergedGlobalKnowledgePoints } = dialogData

  const {
    fields,
    append,
    remove,
    update,
    setValue,
    unregister,
    availableKnowledgePoints,
    groupedScores
  } = useKnowledgePointScores(mergedGlobalKnowledgePoints)

  useEffect(() => {
    unregister(FORM_FIELD.COACH_KNOWLEDGE_POINTS_SCORES)

    fields.forEach((field, index) => {
      setValue(`${FORM_FIELD.COACH_KNOWLEDGE_POINTS_SCORES}.${index}` as const, {
        [FORM_FIELD_NAMES.KNOWLEDGE_POINT_ID]: field.knowledgePointId,
        [FORM_FIELD_NAMES.GRADE]: field.grade,
        [FORM_FIELD_NAMES.SOURCE]: field.feedbackKnowledgePointSource || FEEDBACK_SOURCE_IDS.AI
      })
    })
  }, [fields, setValue, unregister])

  const handleSave = useCallback(
    (oldKnowledgePointId: string, newKnowledgePointId: string, grade: number) => {
      const index = fields.findIndex((f) => f.knowledgePointId === oldKnowledgePointId)
      if (index !== -1) {
        update(index, {
          [FORM_FIELD_NAMES.KNOWLEDGE_POINT_ID]: newKnowledgePointId,
          [FORM_FIELD_NAMES.GRADE]: grade,
          [FORM_FIELD_NAMES.SOURCE]: FEEDBACK_SOURCE_IDS.COACH
        })
        setValue(`${FORM_FIELD.COACH_KNOWLEDGE_POINTS_SCORES}.${index}` as const, {
          [FORM_FIELD_NAMES.KNOWLEDGE_POINT_ID]: newKnowledgePointId,
          [FORM_FIELD_NAMES.GRADE]: grade,
          [FORM_FIELD_NAMES.SOURCE]: FEEDBACK_SOURCE_IDS.COACH
        })
      }
    },
    [fields, update, setValue]
  )

  const handleDelete = useCallback(
    (knowledgePointId: string) => {
      const index = fields.findIndex((f) => f.knowledgePointId === knowledgePointId)
      if (index !== -1) {
        remove(index)
      }
    },
    [fields, remove]
  )

  const handleSaveNewKnowledgePoint = useCallback(
    (knowledgePointId: string, grade: number) => {
      append({
        knowledgePointId,
        grade,
        [FORM_FIELD_NAMES.SOURCE]: FEEDBACK_SOURCE_IDS.COACH
      })

      const newIndex = fields.length
      setValue(`${FORM_FIELD.COACH_KNOWLEDGE_POINTS_SCORES}.${newIndex}` as const, {
        knowledgePointId,
        grade,
        [FORM_FIELD_NAMES.SOURCE]: FEEDBACK_SOURCE_IDS.COACH
      })
    },
    [append, fields.length, setValue]
  )

  const handleAddNew = useCallback(() => {
    if (availableKnowledgePoints.length > 0) {
      setIsDialogOpen(true)
    }
  }, [availableKnowledgePoints])

  return (
    <div className="flex flex-col space-y-4">
      {availableKnowledgePoints.length > 0 && !isClosed && (
        <Button
          onClick={handleAddNew}
          variant="link"
          type="button"
          className="ml-auto no-underline"
        >
          <Plus className="mr-2 h-4 w-4" /> Knowledge Point
        </Button>
      )}

      <AddKnowledgePointDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSave={handleSaveNewKnowledgePoint}
        availableKnowledgePoints={availableKnowledgePoints}
      />

      {Object.entries(groupedScores).map(([group, classifications]) => {
        if (Object.keys(classifications).length === 0) {
          return null
        }

        return (
          <div key={group} className="space-y-4">
            {<p className="text-xs">{group}</p>}
            {Object.entries(classifications).map(([classification, grades]) => (
              <div key={classification} className="space-y-2">
                <p className="text-sm font-semibold">{classification}</p>
                {grades.map((item) => (
                  <KnowledgePointScore
                    key={item.knowledgePointId}
                    initialKnowledgePointId={item.knowledgePointId}
                    initialGrade={item.grade}
                    onSave={handleSave}
                    onDelete={() => handleDelete(item.knowledgePointId)}
                    readonly={isClosed}
                    availableKnowledgePoints={[
                      ...availableKnowledgePoints,
                      mergedGlobalKnowledgePoints.find(
                        (kp) => kp.id.toString() === item.knowledgePointId
                      )
                    ].filter((kp): kp is KnowledgePointDto => !!kp)}
                    initialEditState={item.isNew ?? false}
                  />
                ))}
              </div>
            ))}
          </div>
        )
      })}
    </div>
  )
}
