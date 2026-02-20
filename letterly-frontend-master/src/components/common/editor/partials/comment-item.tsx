import React, { useEffect, useRef } from 'react'
import { ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { cn } from '@/utils/cn'
import { GroupedComment } from '../types'
import { useCommentsContext } from './comments-provider'
import { KnowledgePointBadge } from './knowledge-point-badge'

interface CommentItemProps {
  group: GroupedComment
  isOpen: boolean
  onToggle: () => void
}

export const CommentItem: React.FC<CommentItemProps> = ({ group, isOpen, onToggle }) => {
  const { knowledgePoints, openCommentId } = useCommentsContext()
  const cardRef = useRef<HTMLDivElement>(null)
  const mainComment = group.comments[0]

  const currentItem = mainComment.id === openCommentId

  useEffect(() => {
    const shouldScroll = openCommentId === mainComment.id && isOpen

    if (shouldScroll && cardRef.current) {
      requestAnimationFrame(() => {
        cardRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'end'
        })
      })
    }
  }, [openCommentId, mainComment.id, isOpen])

  return (
    <Card ref={cardRef} className={cn({ 'border-primary': currentItem })}>
      <CardHeader
        className="flex flex-row space-y-0 justify-between w-full p-2 text-sm cursor-pointer"
        onClick={onToggle}
      >
        <span
          className={cn('self-center text-gray-500', {
            'line-clamp-1': !isOpen
          })}
        >
          {mainComment.commentText}
        </span>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={(e) => {
            e.stopPropagation()
            onToggle()
          }}
        >
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        </Button>
      </CardHeader>
      {isOpen && (
        <CardContent className="p-2">
          <div className="space-y-3">
            <KnowledgePointBadge
              knowledgePoints={knowledgePoints || []}
              pointId={mainComment.knowledgePointId}
            />
          </div>
        </CardContent>
      )}
    </Card>
  )
}
