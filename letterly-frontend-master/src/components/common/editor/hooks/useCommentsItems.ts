import { useMemo } from 'react'
import { CommentElement } from '../types'
import { useCommentsContext } from '../partials/comments-provider'

export const useCommentsItems = () => {
  const { comments, openCommentId, setCommentOpen } = useCommentsContext()

  const groupedComments = useMemo(() => {
    const groupedMap = new Map<string, CommentElement[]>()

    const addToGroup = (comment: CommentElement) => {
      if (!groupedMap.has(comment.id)) {
        groupedMap.set(comment.id, [])
      }
      groupedMap.get(comment.id)!.push(comment)

      if (comment.children) {
        comment.children.forEach((child) => {
          if ('id' in child) {
            addToGroup(child)
          }
        })
      }
    }

    comments.forEach(addToGroup)
    return Array.from(groupedMap.entries()).map(([id, comments]) => ({ id, comments }))
  }, [comments])

  const toggleAccordion = (itemId: string) => {
    setCommentOpen(openCommentId === itemId ? null : itemId)
  }

  return {
    groupedComments,
    openItems: openCommentId ? [openCommentId] : [],
    toggleAccordion
  }
}
