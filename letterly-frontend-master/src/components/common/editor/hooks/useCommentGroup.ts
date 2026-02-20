import { useState, useCallback, useEffect } from 'react'
import { useFormContext } from 'react-hook-form'
import { CommentElement } from '../types'
import { useCommentsContext } from '../partials/comments-provider'

export const useCommentGroup = (mainComment: CommentElement, onOpenAccordion: () => void) => {
  const { deleteComment, editComment, setCommentEditing, editingCommentId } = useCommentsContext()
  const { setValue } = useFormContext()

  const [isEditing, setIsEditing] = useState(false)
  const [editedText, setEditedText] = useState(mainComment.commentText)
  const [editedKnowledgePoint, setEditedKnowledgePoint] = useState(
    mainComment.knowledgePointId?.toString() || mainComment.knowledgePoint?.id?.toString() || ''
  )
  const [shouldSync, setShouldSync] = useState(false)

  useEffect(() => {
    if (!isEditing) {
      setEditedText(mainComment.commentText)
      setEditedKnowledgePoint(
        mainComment.knowledgePointId?.toString() || mainComment.knowledgePoint?.id?.toString() || ''
      )
    }
  }, [mainComment, isEditing])

  useEffect(() => {
    if (shouldSync) {
      const updatedComment = {
        ...mainComment,
        commentText: editedText,
        knowledgePointId: editedKnowledgePoint
      }

      setValue(`knowledgePoints.${mainComment.id}.feedback`, editedText)
      setValue(`knowledgePoints.${mainComment.id}.knowledgePoint`, editedKnowledgePoint)
      editComment(updatedComment)
      setShouldSync(false)
    }
  }, [shouldSync, mainComment, editedText, editedKnowledgePoint, setValue, editComment])

  const isAnotherCommentBeingEdited =
    editingCommentId !== null && editingCommentId !== mainComment.id

  const handleEdit = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      if (isAnotherCommentBeingEdited) return
      setIsEditing(true)
      setCommentEditing(mainComment.id)
      onOpenAccordion()
    },
    [isAnotherCommentBeingEdited, mainComment.id, setCommentEditing, onOpenAccordion]
  )

  const handleSave = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      setShouldSync(true)
      setIsEditing(false)
      setCommentEditing(null)
    },
    [setCommentEditing]
  )

  const handleCancel = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      setEditedText(mainComment.commentText)
      setEditedKnowledgePoint(
        mainComment.knowledgePointId?.toString() || mainComment.knowledgePoint?.id?.toString() || ''
      )
      setIsEditing(false)
      setCommentEditing(null)
    },
    [mainComment]
  )

  const handleDelete = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      if (isAnotherCommentBeingEdited) return
      deleteComment(mainComment.id)
    },
    [isAnotherCommentBeingEdited, deleteComment, mainComment.id]
  )

  const handleKnowledgePointChange = useCallback((value: string) => {
    setEditedKnowledgePoint(value)
  }, [])

  return {
    isEditing,
    editedText,
    editedKnowledgePoint,
    handleEdit,
    handleDelete,
    handleSave,
    handleCancel,
    handleKnowledgePointChange,
    setEditedText,
    isAnotherCommentBeingEdited
  }
}
