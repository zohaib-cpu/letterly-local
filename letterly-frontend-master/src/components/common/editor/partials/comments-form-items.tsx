import React, { useEffect } from 'react'
import { useFormContext } from 'react-hook-form'
import { useCommentsItems } from '../hooks/useCommentsItems'
import { CommentFormItem } from './comment-form-item'

interface CommentsFormItemsProps {
  readOnly: boolean
}

interface FormValues {
  [key: string]: {
    feedback: string
    knowledgePoint: number
    sequenceOfText?: string
  }
}

export const CommentsFormItems: React.FC<CommentsFormItemsProps> = ({ readOnly }) => {
  const { groupedComments, openItems, toggleAccordion } = useCommentsItems()
  const { control, setValue, unregister } = useFormContext()

  useEffect(() => {
    if (!groupedComments?.length) return

    const formValues = groupedComments.reduce<FormValues>((acc, group) => {
      const mainComment = group.comments[0]
      acc[mainComment.id] = {
        feedback: mainComment.commentText,
        knowledgePoint: Number(mainComment.knowledgePointId),
        sequenceOfText: mainComment.sequenceOfText
      }
      return acc
    }, {})

    if (Object.keys(formValues).length > 0) {
      unregister('knowledgePoints')
      setValue('knowledgePoints', formValues, {
        shouldDirty: true,
        shouldTouch: true
      })
    }
  }, [groupedComments, setValue, unregister])

  if (!groupedComments?.length) return null

  return (
    <div className="space-y-4 pr-4">
      {groupedComments.map((group) => (
        <CommentFormItem
          key={group.id}
          readOnly={readOnly}
          group={group}
          isOpen={openItems.includes(group.id)}
          onToggle={() => toggleAccordion(group.id)}
          control={control}
        />
      ))}
    </div>
  )
}
