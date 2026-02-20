import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Clock, X } from 'lucide-react'
import { useKnowledgePointsGlobal } from '@/services/query/useKnowledgePointsGlobal'
import { useOrganization } from '@/hooks/useOrganization'
import { useCreateVideoComment } from '../hooks/useCreateVideoComment'

interface VideoCommentFormProps {
  classId: number
  classTopicId: number
  assignmentId: number
  submissionId: number
  studentId: number
  currentTime: number
  onCommentAdded: () => void
  onSeekToTime?: (time: number) => void
}

export const VideoCommentForm: React.FC<VideoCommentFormProps> = ({
  classId,
  classTopicId,
  assignmentId,
  submissionId,
  studentId,
  currentTime,
  onCommentAdded,
  onSeekToTime
}) => {
  const { organization } = useOrganization()
  const [comment, setComment] = useState('')
  const [selectedKnowledgePoint, setSelectedKnowledgePoint] = useState<string>('none')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Fetch knowledge points
  const { data: knowledgePointsData } = useKnowledgePointsGlobal([organization])
  const knowledgePoints = knowledgePointsData?.rawData || []

  // Create comment mutation
  const createComment = useCreateVideoComment()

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

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }

    if (!comment.trim()) return

    setIsSubmitting(true)

    try {
      await createComment.mutateAsync({
        classId,
        classTopicId,
        assignmentId,
        submissionId,
        studentId,
        comment: comment.trim(),
        timestamp: Math.floor(currentTime),
        knowledgePointId: undefined
      })

      // Reset form
      setComment('')
      setSelectedKnowledgePoint('none')
      onCommentAdded()
    } catch (error) {
      console.error('Failed to create comment:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-4">
      {/* Comment Input */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Comment</label>
        <Textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Add your comment about this part of the video..."
          className="min-h-[80px]"
          disabled={isSubmitting}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
              handleSubmit()
            }
          }}
        />
      </div>

      {/* Submit Button */}
      <div className="flex justify-end">
        <Button
          type="button"
          onClick={handleSubmit}
          disabled={!comment.trim() || isSubmitting}
          className="w-full"
        >
          {isSubmitting ? 'Adding Comment...' : 'Add Comment'}
        </Button>
      </div>
    </div>
  )
}
