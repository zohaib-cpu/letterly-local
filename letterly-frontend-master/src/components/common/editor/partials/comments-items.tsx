import { CommentItem } from './comment-item'
import { useCommentsItems } from '../hooks/useCommentsItems'

export const CommentsItems: React.FC = () => {
  const { groupedComments, openItems, toggleAccordion } = useCommentsItems()

  if (!groupedComments?.length) return null

  return (
    <div className="w-full space-y-4">
      {groupedComments.map((group) => (
        <CommentItem
          key={group.id}
          group={group}
          isOpen={openItems.includes(group.id)}
          onToggle={() => toggleAccordion(group.id)}
        />
      ))}
    </div>
  )
}
