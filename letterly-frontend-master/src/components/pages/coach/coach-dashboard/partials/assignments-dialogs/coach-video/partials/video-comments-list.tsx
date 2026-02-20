import React, { useState } from 'react'
import { VideoCommentDto } from '@/services/LetterlyApi'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Clock, User, MessageSquare, Trash2, Edit, Check, X } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { useUpdateVideoComment } from '../hooks/useUpdateVideoComment'
import { useDeleteVideoComment } from '../hooks/useDeleteVideoComment'

// Proper interface definition since VideoCommentDto is just 'object' in generated API
interface VideoComment {
  id: number
  submissionVideoId: number
  authorId: number
  author?: {
    id: number
    firstName: string
    lastName: string
    fullUserName: string
  }
  knowledgePointId?: number
  knowledgePoint?: {
    id: number
    name: string
    code: string
  }
  parentCommentId?: number
  isStudentComment: boolean
  timestamp?: number
  comment: string
  muxReplyAssetId?: string
  muxReplyPlaybackId?: string
  isAIGenerated: boolean
  createdAt: string | Date
  updatedAt: string | Date
  replies?: VideoComment[]
  // Extended properties from useAllVideoComments
  round?: number
  submissionId?: number
  submission?: any
}

interface VideoCommentsListProps {
  comments: VideoCommentDto[]
  currentTime: number
  onSeekToTime: (time: number) => void
  classId: number
  classTopicId: number
  assignmentId: number
  submissionId: number
  studentId: number
  onDeleteComment: (comment: VideoCommentDto) => void
  readOnly?: boolean
}

export const VideoCommentsList: React.FC<VideoCommentsListProps> = ({
  comments,
  currentTime,
  onSeekToTime,
  classId,
  classTopicId,
  assignmentId,
  submissionId,
  studentId,
  onDeleteComment,
  readOnly = false
}) => {
  const [editingCommentId, setEditingCommentId] = useState<number | null>(null)
  const [editComment, setEditComment] = useState('')
  const [editTimestamp, setEditTimestamp] = useState('')

  const updateComment = useUpdateVideoComment()
  const deleteComment = useDeleteVideoComment()
  // Ensure comments is always an array and cast to proper type
  const safeComments: VideoComment[] = (Array.isArray(comments) ? comments : []) as VideoComment[]

  // Group comments by parent (threaded structure)
  const groupedComments = safeComments.reduce(
    (acc, comment) => {
      const parentId = comment.parentCommentId || 0
      if (!acc[parentId]) {
        acc[parentId] = []
      }
      acc[parentId].push(comment)
      return acc
    },
    {} as Record<number, VideoComment[]>
  )

  // Sort comments by timestamp (handle optional timestamp with default 0)
  Object.keys(groupedComments).forEach((key) => {
    groupedComments[Number(key)].sort((a, b) => (a.timestamp ?? 0) - (b.timestamp ?? 0))
  })

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const parseTime = (label: string): number | null => {
    const trimmed = label.trim()
    if (!trimmed) return null
    const parts = trimmed.split(':').map((p) => p.trim())
    if (parts.some((p) => p === '' || isNaN(Number(p)))) return null

    if (parts.length === 2) {
      const [m, s] = parts.map(Number)
      if (s >= 60 || m < 0 || s < 0) return null
      return m * 60 + s
    }

    if (parts.length === 3) {
      const [h, m, s] = parts.map(Number)
      if (m >= 60 || s >= 60 || h < 0 || m < 0 || s < 0) return null
      return h * 3600 + m * 60 + s
    }

    return null
  }

  const isCurrentTime = (timestamp: number) => {
    return Math.abs(timestamp - currentTime) < 2 // Within 2 seconds
  }

  const handleEditComment = (comment: VideoComment) => {
    if (readOnly) return // Prevent editing in read-only mode
    setEditingCommentId(comment.id)
    setEditComment(comment.comment)
    setEditTimestamp(comment.timestamp ? formatTime(comment.timestamp) : '')
  }

  const handleSaveEdit = async (commentId: number) => {
    try {
      const parsedTime = parseTime(editTimestamp)
      await updateComment.mutateAsync({
        classId,
        classTopicId,
        assignmentId,
        submissionId,
        studentId,
        commentId,
        comment: editComment.trim(),
        timestamp: parsedTime !== null ? Math.floor(parsedTime) : undefined
      })
      setEditingCommentId(null)
      setEditComment('')
      setEditTimestamp('')
    } catch (error) {
      console.error('Failed to update comment:', error)
    }
  }

  const handleCancelEdit = () => {
    setEditingCommentId(null)
    setEditComment('')
    setEditTimestamp('')
  }

  const handleDeleteComment = (comment: VideoComment) => {
    onDeleteComment(comment as VideoCommentDto)
  }

  const renderCommentThread = (commentItem: VideoComment, level = 0) => {
    if (!commentItem) return null

    const replies = groupedComments[commentItem.id] || []
    const isStudentComment = commentItem.isStudentComment

    return (
      <div key={commentItem.id} className={level > 0 ? 'ml-6 mt-2' : ''}>
        <Card
          className={`p-3 cursor-pointer transition-all duration-200 hover:bg-primary/20 hover:border-primary hover:shadow-md ${
            commentItem.timestamp !== undefined && isCurrentTime(commentItem.timestamp)
              ? 'border-primary bg-primary/10 shadow-md'
              : 'border-gray-200'
          } ${level > 0 ? 'border-l-2 border-l-primary/30' : ''}`}
          onClick={() => commentItem.timestamp !== undefined && onSeekToTime(commentItem.timestamp)}
        >
          <div className="space-y-2">
            {/* Comment Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 flex-wrap">
                {commentItem.round && (
                  <Badge
                    variant="outline"
                    className="text-xs bg-blue-50 text-blue-700 border-blue-200"
                  >
                    Round {commentItem.round}
                  </Badge>
                )}
                {isStudentComment && (
                  <Badge
                    variant="outline"
                    className="text-xs bg-green-50 text-green-700 border-green-200"
                  >
                    Student Reply
                  </Badge>
                )}
                <Button
                  variant="ghost"
                  size="default"
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    if (commentItem.timestamp !== undefined) {
                      onSeekToTime(commentItem.timestamp)
                    }
                  }}
                  className="!bg-primary !text-white hover:!bg-primary-600 !rounded-md h-6 px-2 text-xs !border-0"
                >
                  <Clock className="h-3 w-3 mr-1" />
                  {commentItem.timestamp !== undefined ? formatTime(commentItem.timestamp) : '0:00'}
                </Button>
                {commentItem.knowledgePoint && (
                  <Badge variant="secondary" className="text-xs">
                    {commentItem.knowledgePoint.name}
                  </Badge>
                )}
              </div>
              {!readOnly && !isStudentComment && (
                <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                  <Button
                    variant="ghost"
                    size="default"
                    type="button"
                    className="h-6 w-6 p-0"
                    onClick={() => handleEditComment(commentItem)}
                  >
                    <Edit className="h-3 w-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="default"
                    type="button"
                    className="h-6 w-6 p-0 text-red-500"
                    onClick={() => handleDeleteComment(commentItem)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              )}
            </div>

            {/* Comment Content */}
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <MessageSquare className="h-4 w-4 mt-0.5 text-gray-400" />
                <div className="flex-1">
                  {!readOnly && !isStudentComment && editingCommentId === commentItem.id ? (
                    <div className="space-y-2">
                      <div className="flex gap-2 items-center">
                        <Input
                          value={editTimestamp}
                          onChange={(e) => setEditTimestamp(e.target.value)}
                          placeholder="mm:ss or hh:mm:ss"
                          className="w-[120px] font-mono text-xs"
                          variant="form"
                        />
                        <span className="text-xs text-gray-500">Timestamp</span>
                        {editTimestamp && parseTime(editTimestamp) === null && (
                          <span className="text-xs text-red-500">Invalid format</span>
                        )}
                      </div>
                      <Textarea
                        value={editComment}
                        onChange={(e) => setEditComment(e.target.value)}
                        className="min-h-[60px] text-sm"
                        placeholder="Edit your comment..."
                      />
                      <div className="flex gap-3 justify-end">
                        <Button
                          size="default"
                          type="button"
                          onClick={() => handleSaveEdit(commentItem.id)}
                          disabled={!editComment.trim() || updateComment.isPending}
                          className="px-5 h-9 font-medium"
                        >
                          <Check className="h-3 w-3 mr-1" />
                          Save
                        </Button>
                        <Button
                          size="default"
                          variant="outlined"
                          type="button"
                          onClick={handleCancelEdit}
                          className="px-5 h-9 font-medium"
                        >
                          <X className="h-3 w-3 mr-1" />
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-700">{commentItem.comment || ''}</p>
                  )}
                </div>
              </div>

              {/* Comment Metadata */}
              <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center gap-2">
                  <User className="h-3 w-3" />
                  <span>
                    {commentItem.author?.firstName} {commentItem.author?.lastName}
                  </span>
                </div>
                <span>
                  {formatDistanceToNow(new Date(commentItem.createdAt), { addSuffix: true })}
                </span>
              </div>

              {/* AI Generated Badge */}
              {commentItem.isAIGenerated && (
                <Badge variant="secondary" className="text-xs">
                  AI Generated
                </Badge>
              )}
            </div>
          </div>
        </Card>

        {/* Render Replies */}
        {replies.map((reply) => renderCommentThread(reply, level + 1))}
      </div>
    )
  }

  // Get top-level comments (no parent)
  const topLevelComments = groupedComments[0] || []

  if (topLevelComments.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
        <MessageSquare className="h-12 w-12 text-gray-300 mb-4" />
        <p className="text-sm font-medium text-gray-600 mb-2">No comments yet</p>
        <p className="text-xs text-gray-500">
          Start adding feedback by clicking on the video timeline to create timestamped comments.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {topLevelComments.map((comment) => renderCommentThread(comment))}
    </div>
  )
}
