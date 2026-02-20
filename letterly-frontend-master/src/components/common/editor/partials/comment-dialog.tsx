import React, { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { DialogDescription } from '@radix-ui/react-dialog'
import { useCommentsContext } from './comments-provider'
import { KnowledgePointSelect } from './knowledge-point-select'

interface CommentDialogProps {
  onClose: () => void
  onAddComment: (comment: string, knowledgePointId: string) => void
}

export const CommentDialog: React.FC<CommentDialogProps> = ({ onClose, onAddComment }) => {
  const [comment, setComment] = useState('')
  const [knowledgePointId, setKnowledgePointId] = useState<string | null>(null)
  const { knowledgePoints, setCommentOpen } = useCommentsContext()

  const handleClose = () => {
    setCommentOpen(null)
    onClose()
  }

  const handleSubmit = () => {
    if (knowledgePointId) {
      onAddComment(comment, knowledgePointId)
      handleClose()
    }
  }

  return (
    <Dialog open={true} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="sr-only">Add Comment</DialogTitle>
          <DialogDescription className="sr-only">Add comment</DialogDescription>
        </DialogHeader>
        <KnowledgePointSelect
          value={knowledgePointId || undefined}
          onValueChange={setKnowledgePointId}
          knowledgePoints={knowledgePoints || []}
          className="text-left"
        />
        <Textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Enter your comment"
          className="resize-none"
        />
        <DialogFooter>
          <Button disabled={!knowledgePointId} onClick={handleSubmit}>
            Add Comment
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
