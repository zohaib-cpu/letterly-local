import React, { useState, useEffect, useMemo } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Clock, MessageSquare, User, Edit, Trash2, Reply } from 'lucide-react'
import { VideoCommentDto } from '@/services/LetterlyApi'
import { useCreateStudentVideoComment } from '../hooks/useCreateStudentVideoComment'
import { useUpdateStudentVideoComment } from '../hooks/useUpdateStudentVideoComment'
import { useDeleteStudentVideoComment } from '../hooks/useDeleteStudentVideoComment'
import { useToasts } from '@/context/toast-provider'

interface VideoCommentThreadProps {
  comments: VideoCommentDto[]
  currentTime: number
  onSeekToTime: (time: number) => void
  classId: number
  classTopicId: number
  assignmentId: number
  submissionId: number
  studentId: number
}

interface VideoCommentItemProps {
  comment: VideoCommentDto
  currentTime: number
  onSeekToTime: (time: number) => void
  onReply: (parentCommentId: number) => void
  onEdit: (comment: VideoCommentDto) => void
  onDelete: (commentId: number) => void
  isStudent: boolean
  hasStudentReplied?: boolean
}

const VideoCommentItem: React.FC<VideoCommentItemProps> = ({
  comment,
  currentTime,
  onSeekToTime,
  onReply,
  onEdit,
  onDelete,
  isStudent,
  hasStudentReplied = false
}) => {
  const isHighlighted = Math.abs(currentTime - (comment.timestamp || 0)) < 2
  const isCoachComment = !comment.isStudentComment

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <Card
      className={`p-3 mb-3 cursor-pointer transition-all duration-200 hover:bg-primary/20 hover:border-primary hover:shadow-md ${
        isHighlighted ? 'border-primary bg-primary/10 shadow-md' : 'border-gray-200'
      }`}
      onClick={() => comment.timestamp && onSeekToTime(comment.timestamp)}
    >
      <div className="space-y-2">
        {/* Comment Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {isCoachComment ? (
                <User className="h-4 w-4 text-blue-600" />
              ) : (
                <MessageSquare className="h-4 w-4 text-green-600" />
              )}
              <span className="text-sm font-medium">{isCoachComment ? 'Coach' : 'You'}</span>
            </div>
            {comment.timestamp != null && (
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation()
                  onSeekToTime(comment.timestamp || 0)
                }}
                className="!bg-primary !text-white hover:!bg-primary-600 !rounded-md h-6 px-2 text-xs !border-0"
              >
                <Clock className="h-3 w-3 mr-1" />
                {formatTime(comment.timestamp)}
              </Button>
            )}
          </div>

          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            {/* Reply button - show for coach comments when student is viewing, but only if they haven't replied yet */}
            {isStudent && isCoachComment && !hasStudentReplied && (
              <Button
                variant="outline"
                size="default"
                onClick={() => onReply(comment.id)}
                className="h-8 px-4 text-sm font-medium hover:bg-primary hover:text-white hover:border-primary transition-colors"
              >
                <Reply className="h-4 w-4 mr-1.5" />
                Reply
              </Button>
            )}
            {/* Show indicator if student has already replied */}
            {isStudent && isCoachComment && hasStudentReplied && (
              <span className="text-xs text-gray-500 italic">Replied</span>
            )}
            {/* Edit and Delete buttons - only for student's own comments */}
            {isStudent && comment.isStudentComment && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(comment)}
                  className="h-6 px-2 text-xs"
                >
                  <Edit className="h-3 w-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDelete(comment.id)}
                  className="h-6 px-2 text-xs text-red-600 hover:text-red-700"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Comment Content */}
        <div className="space-y-2">
          <div className="flex items-start gap-2">
            <MessageSquare className="h-4 w-4 mt-0.5 text-gray-400" />
            <div className="flex-1">
              <p className="text-sm text-gray-700">{comment.comment}</p>
            </div>
          </div>

          {/* Comment Metadata */}
          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center gap-2">
              <User className="h-3 w-3" />
              <span>{isCoachComment ? 'Coach' : 'You'}</span>
            </div>
            <span>{new Date(comment.createdAt).toLocaleString()}</span>
          </div>

          {/* Knowledge Point */}
          {comment.knowledgePoint && (
            <Badge variant="secondary" className="text-xs">
              {comment.knowledgePoint.name}
            </Badge>
          )}
        </div>
      </div>
    </Card>
  )
}

export const VideoCommentThread: React.FC<VideoCommentThreadProps> = ({
  comments,
  currentTime,
  onSeekToTime,
  classId,
  classTopicId,
  assignmentId,
  submissionId,
  studentId
}) => {
  const [replyingTo, setReplyingTo] = useState<number | null>(null)
  const [editingComment, setEditingComment] = useState<VideoCommentDto | null>(null)
  const [replyText, setReplyText] = useState('')
  const [editText, setEditText] = useState('')
  // Local state to hold updated comments for immediate UI update
  const [localComments, setLocalComments] = useState<VideoCommentDto[]>(comments)

  const { addSuccessToast, addErrorToast } = useToasts()

  const createComment = useCreateStudentVideoComment()
  const updateComment = useUpdateStudentVideoComment()
  const deleteComment = useDeleteStudentVideoComment()

  // Sync local comments with prop comments when they change
  useEffect(() => {
    setLocalComments(comments)
  }, [comments])

  // Group comments by parent (threaded structure) - use localComments for immediate updates
  const groupedComments = useMemo(() => {
    return localComments.reduce(
      (acc, comment) => {
        const parentId = comment.parentCommentId || 0
        if (!acc[parentId]) {
          acc[parentId] = []
        }
        acc[parentId].push(comment)
        return acc
      },
      {} as Record<number, VideoCommentDto[]>
    )
  }, [localComments])

  const handleReply = (parentCommentId: number) => {
    setReplyingTo(parentCommentId)
    setReplyText('')
  }

  const handleEdit = (comment: VideoCommentDto) => {
    setEditingComment(comment)
    setEditText(comment.comment)
  }

  const handleDelete = async (commentId: number) => {
    if (confirm('Are you sure you want to delete this comment?')) {
      // Optimistically remove the comment from local state immediately
      setLocalComments((prevComments) => prevComments.filter((comment) => comment.id !== commentId))

      try {
        await deleteComment.mutateAsync({
          commentId,
          submissionId,
          classId,
          classTopicId,
          assignmentId,
          studentId
        })
        addSuccessToast('Comment deleted successfully')
      } catch (error) {
        // Revert optimistic update on error
        setLocalComments(comments)
        addErrorToast('Failed to delete comment')
      }
    }
  }

  const handleSubmitReply = async () => {
    if (!replyText.trim() || !replyingTo) return

    const replyTextValue = replyText.trim()
    const parentCommentId = replyingTo

    // Create optimistic comment for immediate UI update
    const optimisticComment: VideoCommentDto = {
      id: Date.now(), // Temporary ID
      submissionVideoId: 0,
      authorId: studentId,
      parentCommentId: parentCommentId,
      isStudentComment: true,
      timestamp: undefined,
      comment: replyTextValue,
      isAIGenerated: false,
      createdAt: new Date().toISOString() as any,
      updatedAt: new Date().toISOString() as any
    }

    // Optimistically add the reply to localComments immediately
    setLocalComments((prevComments) => [...prevComments, optimisticComment])

    // Clear form immediately for better UX
    setReplyText('')
    setReplyingTo(null)

    try {
      const createdComment = await createComment.mutateAsync({
        submissionId,
        classId,
        classTopicId,
        assignmentId,
        studentId,
        comment: replyTextValue,
        timestamp: undefined,
        parentCommentId: parentCommentId
      })

      // Replace optimistic comment with real comment from server
      setLocalComments((prevComments) =>
        prevComments.map((comment) =>
          comment.id === optimisticComment.id ? createdComment : comment
        )
      )

      addSuccessToast('Reply added successfully')
    } catch (error) {
      // Revert optimistic update on error
      setLocalComments(comments)
      setReplyingTo(parentCommentId) // Restore reply form
      setReplyText(replyTextValue) // Restore reply text
      addErrorToast('Failed to add reply')
    }
  }

  const handleSubmitEdit = async () => {
    if (!editText.trim() || !editingComment) return

    // Optimistically update the comment in local state immediately
    setLocalComments((prevComments) =>
      prevComments.map((comment) =>
        comment.id === editingComment.id
          ? { ...comment, comment: editText.trim(), updatedAt: new Date().toISOString() }
          : comment
      )
    )

    try {
      await updateComment.mutateAsync({
        commentId: editingComment.id,
        submissionId,
        classId,
        classTopicId,
        assignmentId,
        studentId,
        comment: editText.trim()
      })

      setEditText('')
      setEditingComment(null)
      addSuccessToast('Comment updated successfully')
    } catch (error) {
      // Revert optimistic update on error
      setLocalComments(comments)
      addErrorToast('Failed to update comment')
    }
  }

  const renderCommentThread = (comment: VideoCommentDto, level = 0) => {
    const replies = groupedComments[comment.id] || []

    // Check if student has already replied to this coach comment
    const hasStudentReplied =
      !comment.isStudentComment && replies.some((reply) => reply.isStudentComment === true)

    return (
      <div key={comment.id} className={level > 0 ? 'ml-6' : ''}>
        <VideoCommentItem
          comment={comment}
          currentTime={currentTime}
          onSeekToTime={onSeekToTime}
          onReply={handleReply}
          onEdit={handleEdit}
          onDelete={handleDelete}
          isStudent={true}
          hasStudentReplied={hasStudentReplied}
        />

        {/* Reply Form */}
        {replyingTo === comment.id && (
          <Card className="p-4 mb-3 ml-4 border-2 border-primary/20 bg-primary/5">
            <div className="space-y-3">
              <Textarea
                placeholder="Write your reply..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="min-h-[100px] text-sm"
              />
              <div className="flex gap-3 justify-end">
                <Button
                  size="default"
                  variant="outline"
                  onClick={() => {
                    setReplyingTo(null)
                    setReplyText('')
                  }}
                  disabled={createComment.isPending}
                  className="px-5 h-9 font-medium"
                >
                  Cancel
                </Button>
                <Button
                  size="default"
                  onClick={handleSubmitReply}
                  disabled={!replyText.trim() || createComment.isPending}
                  className="px-5 h-9 font-medium"
                >
                  {createComment.isPending ? 'Sending...' : 'Send'}
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Edit Form */}
        {editingComment?.id === comment.id && (
          <Card className="p-3 mb-3 ml-4">
            <div className="space-y-2">
              <Textarea
                placeholder="Edit your comment..."
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="min-h-[80px]"
                disabled={updateComment.isPending}
              />
              <div className="flex gap-3 justify-end">
                <Button
                  size="default"
                  onClick={handleSubmitEdit}
                  disabled={!editText.trim() || updateComment.isPending}
                  className="px-5 h-9 font-medium"
                >
                  {updateComment.isPending ? 'Saving...' : 'Save'}
                </Button>
                <Button
                  size="default"
                  variant="outlined"
                  onClick={() => setEditingComment(null)}
                  disabled={updateComment.isPending}
                  className="px-5 h-9 font-medium"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Render Replies */}
        {replies.map((reply) => renderCommentThread(reply, level + 1))}
      </div>
    )
  }

  // Get top-level comments (no parent)
  const topLevelComments = groupedComments[0] || []

  return (
    <div className="space-y-4">
      {topLevelComments.map((comment) => renderCommentThread(comment))}
    </div>
  )
}
