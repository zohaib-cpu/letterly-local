import React, { useEffect, useRef } from 'react'
import { Control, Controller, useFormContext } from 'react-hook-form'
import { ChevronDown, Pencil, Save, Trash2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/utils/cn'
import { GroupedComment } from '../types'
import { useCommentsContext } from './comments-provider'
import { KnowledgePointBadge } from './knowledge-point-badge'
import { useCommentGroup } from '../hooks/useCommentGroup'
import { KnowledgePointSelect } from './knowledge-point-select'

interface CommentFormItemProps {
  group: GroupedComment
  isOpen: boolean
  onToggle: () => void
  control: Control<any>
  readOnly: boolean
}

export const CommentFormItem: React.FC<CommentFormItemProps> = ({
  group,
  isOpen,
  onToggle,
  control,
  readOnly
}) => {
  const mainComment = group.comments[0]
  const { knowledgePoints, editingCommentId, openCommentId, setCommentOpen } = useCommentsContext()
  const { setValue, getValues } = useFormContext()
  const cardRef = useRef<HTMLDivElement>(null)

  const {
    isEditing,
    editedText,
    editedKnowledgePoint,
    handleEdit,
    handleDelete,
    handleCancel,
    handleKnowledgePointChange,
    setEditedText,
    handleSave: originalHandleSave
  } = useCommentGroup(mainComment, onToggle)

  const formValue = getValues(`knowledgePoints.${mainComment.id}`)

  useEffect(() => {
    if (isEditing && formValue) {
      setEditedText(formValue.feedback)
      handleKnowledgePointChange(formValue.knowledgePoint?.toString())
    }
  }, [isEditing, formValue])

  useEffect(() => {
    const shouldScroll =
      (editingCommentId === mainComment.id && isEditing) ||
      (openCommentId === mainComment.id && isOpen)

    if (shouldScroll && cardRef.current) {
      requestAnimationFrame(() => {
        cardRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'end'
        })
      })
    }
  }, [editingCommentId, openCommentId, mainComment.id, isEditing, isOpen])

  const handleSave = (e: React.MouseEvent<HTMLButtonElement>) => {
    setValue(`knowledgePoints.${mainComment.id}.feedback`, editedText)
    setValue(`knowledgePoints.${mainComment.id}.knowledgePoint`, editedKnowledgePoint)
    originalHandleSave(e)
  }

  const currentItem = mainComment.id === editingCommentId || mainComment.id === openCommentId

  const handleHeaderClick = () => {
    setCommentOpen(mainComment.id)
    onToggle()
  }

  const displayedText = formValue?.feedback || mainComment.commentText
  const displayedKnowledgePoint = formValue?.knowledgePoint || mainComment.knowledgePoint?.id

  return (
    <Card ref={cardRef} className={cn({ 'border-primary': isEditing || currentItem })}>
      {!isEditing && (
        <CardHeader
          className={cn(
            'flex flex-row space-y-0 justify-between w-full p-2 text-sm cursor-pointer'
          )}
          onClick={handleHeaderClick}
        >
          <span
            className={cn('self-center text-gray-500', {
              'line-clamp-1': !isOpen
            })}
          >
            {displayedText}
          </span>
          <div className="flex" onClick={(e) => e.stopPropagation()}>
            {!readOnly && (
              <>
                <Button type="button" variant="ghost" size="icon" onClick={handleEdit}>
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button type="button" variant="ghost" size="icon" onClick={handleDelete}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </>
            )}
            <Button type="button" variant="ghost" size="icon" onClick={handleHeaderClick}>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
              />
            </Button>
          </div>
        </CardHeader>
      )}
      {(isOpen || isEditing) && (
        <CardContent className="p-2">
          <div className={cn({ 'sr-only': !isEditing })}>
            <div className="space-y-4">
              <Controller
                name={`knowledgePoints.${mainComment.id}.feedback`}
                control={control}
                defaultValue={mainComment.commentText}
                render={({ field }) => (
                  <Textarea
                    {...field}
                    value={isEditing ? editedText : field.value || ''}
                    onChange={(e) => {
                      if (isEditing) {
                        setEditedText(e.target.value)
                      }
                      field.onChange(e)
                    }}
                    placeholder="Edit your comment"
                    className="resize-none"
                    disabled={!isEditing}
                  />
                )}
              />
              <Controller
                name={`knowledgePoints.${mainComment.id}.knowledgePoint`}
                control={control}
                defaultValue={mainComment.knowledgePointId}
                render={({ field }) => (
                  <KnowledgePointSelect
                    value={(isEditing ? editedKnowledgePoint : field.value)?.toString()}
                    onValueChange={(value) => {
                      if (isEditing) {
                        handleKnowledgePointChange(value)
                      }
                      field.onChange(value)
                    }}
                    knowledgePoints={knowledgePoints || []}
                    className="text-left"
                  />
                )}
              />
              {isEditing && (
                <div className="flex justify-start space-x-2">
                  <Button type="button" variant="ghost" size="icon" onClick={handleSave}>
                    <Save className="h-4 w-4 text-secondary" />
                  </Button>
                  <Button type="button" variant="ghost" size="icon" onClick={handleCancel}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          </div>
          {!isEditing && (
            <div className="mb-2">
              <KnowledgePointBadge
                knowledgePoints={knowledgePoints || []}
                pointId={displayedKnowledgePoint}
                knowledgePoint={mainComment.knowledgePoint}
              />
            </div>
          )}
        </CardContent>
      )}
    </Card>
  )
}
