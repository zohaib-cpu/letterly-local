import React, { createContext, useContext, ReactNode, useState, useCallback, useMemo } from 'react'
import { CommentElement } from '@/components/common/editor/types'
import { KnowledgePointDto } from '@/services/LetterlyApi'

interface CommentsContextType {
  comments: CommentElement[]
  knowledgePoints?: KnowledgePointDto[]
  editComment: (editedComment: CommentElement) => void
  deleteComment: (commentIdToDelete: string) => void
  updateCommentsData: (data: Partial<UpdateData>) => void
  openCommentId: string | null
  editingCommentId: string | null
  setCommentOpen: (commentId: string | null) => void
  setCommentEditing: (commentId: string | null) => void
}

interface UpdateData {
  comments?: CommentElement[]
  editComment?: (editedComment: CommentElement) => void
  deleteComment?: (commentIdToDelete: string) => void
}

const CommentsContext = createContext<CommentsContextType | undefined>(undefined)

export const useCommentsContext = () => {
  const context = useContext(CommentsContext)
  if (!context) {
    throw new Error('useComments must be used within a CommentsProvider')
  }
  return context
}

interface CommentsProviderProps {
  children: ReactNode
  knowledgePoints?: KnowledgePointDto[]
}

export const CommentsProvider: React.FC<CommentsProviderProps> = ({
  children,
  knowledgePoints
}) => {
  const [comments, setComments] = useState<CommentElement[]>([])
  const [openCommentId, setOpenCommentId] = useState<string | null>(null)
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null)
  const [editCommentFn, setEditCommentFn] = useState<(editedComment: CommentElement) => void>(
    () => () => {}
  )
  const [deleteCommentFn, setDeleteCommentFn] = useState<(commentIdToDelete: string) => void>(
    () => () => {}
  )

  const updateCommentsData = useCallback((data: Partial<UpdateData>) => {
    if (data.comments !== undefined) {
      setComments(data.comments)
    }
    if (data.editComment) {
      setEditCommentFn(() => data.editComment)
    }
    if (data.deleteComment) {
      setDeleteCommentFn(() => data.deleteComment)
    }
  }, [])

  const setCommentOpen = useCallback((commentId: string | null) => {
    setOpenCommentId(commentId)
  }, [])

  const setCommentEditing = useCallback((commentId: string | null) => {
    setEditingCommentId(commentId)
  }, [])

  const contextValue = useMemo(
    () => ({
      comments,
      knowledgePoints,
      editComment: editCommentFn,
      deleteComment: deleteCommentFn,
      updateCommentsData,
      openCommentId,
      editingCommentId,
      setCommentOpen,
      setCommentEditing
    }),
    [
      comments,
      knowledgePoints,
      editCommentFn,
      deleteCommentFn,
      updateCommentsData,
      openCommentId,
      editingCommentId,
      setCommentOpen,
      setCommentEditing
    ]
  )

  return <CommentsContext.Provider value={contextValue}>{children}</CommentsContext.Provider>
}
