import React from 'react'
import { MessageSquarePlus } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Range } from 'slate'
import { Button } from '@/components/ui/button'

interface CommentToolbarProps {
  selection: Range | null
  onAddComment: () => void
  mode: 'editor' | 'commentOnly' | 'readOnly'
}
// TODO: zapytac na daily czy skoro implementujemy, ze dialog nie pojawia sie juz po kliku w komentarz to czy przypadkiem nie chcemy zmienic aby usunac przycisk do toggleMode - czy zostawiamy. Mozemy teraz usunac go wlasciwie - ale obadaj to jeszcze!

const CommentToolbar = ({ selection, onAddComment, mode }: CommentToolbarProps) => {
  const isSelectionActive = selection && !Range.isCollapsed(selection)

  if (mode !== 'commentOnly') return null
  //   if (mode === 'readOnly') return null

  if (!isSelectionActive) return null

  return (
    <div className="absolute top-4 right-4 flex items-center gap-2 bg-white rounded-lg shadow-lg z-50">
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              onClick={onAddComment}
              type="button"
              aria-label="Add comment"
              variant="ghost"
              className="hover:bg-gray-200 rounded-lg"
            >
              <MessageSquarePlus className="w-4 h-4 text-primary" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p className="text-xs text-white">Add comment</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  )
}

export default CommentToolbar
