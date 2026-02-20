import { Button } from '@/components/ui/button'
import { RelationshipDto } from '@/services/LetterlyApi'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/utils/cn'

type ColorKey = 'class-student' | 'user-assigned' | 'class-coach' | 'lesson-coach'

const COLOR_MAPPING: Record<ColorKey, { bg: string; border: string; text: string }> = {
  'class-student': {
    bg: 'bg-badge-draft-bg',
    border: 'border-badge-draft-text',
    text: 'text-badge-draft-text'
  },
  'user-assigned': {
    bg: 'bg-badge-feedback-bg',
    border: 'border-badge-feedback-text',
    text: 'text-badge-feedback-text'
  },
  'class-coach': {
    bg: 'bg-badge-published-bg',
    border: 'border-badge-published-text',
    text: 'text-badge-published-text'
  },
  'lesson-coach': {
    bg: 'bg-badge-todo-bg',
    border: 'border-badge-todo-text',
    text: 'text-badge-todo-text'
  }
}

const getColors = (colorKey: string) => {
  const defaultColors = {
    bg: 'bg-gray-100',
    border: 'border-gray-300',
    text: 'text-gray-700'
  }

  switch (colorKey) {
    case 'class-student':
      return COLOR_MAPPING['class-student']
    case 'user-assigned':
      return COLOR_MAPPING['user-assigned']
    case 'class-coach':
      return COLOR_MAPPING['class-coach']
    case 'lesson-coach':
      return COLOR_MAPPING['lesson-coach']
    default:
      return defaultColors
  }
}

const CollapsibleItemList = ({
  title,
  items,
  relationshipIndex,
  section,
  isExpanded,
  toggleSection
}: {
  title: string
  items: string[]
  relationshipIndex: number
  section: string
  isExpanded: boolean
  toggleSection: () => void
}) => {
  if (items.length === 0) return null

  const hasMoreItems = items.length > 5

  return (
    <div className="ml-2 mb-2">
      <Button
        type="button"
        className={cn(
          'flex items-center cursor-pointer text-xs font-medium text-gray-600 uppercase mb-1 text-left p-0 pb-1 h-auto'
        )}
        variant="ghost"
        onClick={toggleSection}
        aria-expanded={isExpanded}
        aria-controls={`${section}-content-${relationshipIndex}`}
        disabled={!hasMoreItems}
      >
        <span className="mr-1">{title}</span>
        {hasMoreItems && (
          <ChevronDown
            className={cn('w-4 h-4 transform', isExpanded ? 'rotate-180' : '')}
            aria-hidden="true"
          />
        )}
      </Button>

      <div className="flex flex-wrap gap-1 mt-1" id={`${section}-content-${relationshipIndex}`}>
        {items.slice(0, isExpanded ? undefined : 5).map((item, idx) => (
          <span
            key={idx}
            className="inline-flex items-center px-2 py-1 mb-1 rounded text-xs font-medium bg-white border border-gray-200"
          >
            {item}
          </span>
        ))}

        {!isExpanded && hasMoreItems && (
          <Button
            type="button"
            className={cn(
              'flex items-center cursor-pointer text-xs font-medium text-gray-600 uppercase mb-1 text-left px-2 bg-white border border-gray-200 rounded py-1 h-auto'
            )}
            variant="ghost"
            onClick={toggleSection}
            aria-label={`Show ${items.length - 5} more ${title.toLowerCase()}`}
          >
            +{items.length - 5} more
          </Button>
        )}
      </div>
    </div>
  )
}

type ExpandedSectionsType = Record<string, boolean>

export const RelationshipColumn = ({ relationships }: { relationships: RelationshipDto[] }) => {
  const [expandedSections, setExpandedSections] = useState<ExpandedSectionsType>({})

  const toggleSection = (relationshipIndex: number, section: string): void => {
    const key = `${relationshipIndex}-${section}`
    setExpandedSections((prev) => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const isExpanded = (relationshipIndex: number, section: string): boolean => {
    const key = `${relationshipIndex}-${section}`
    return expandedSections[key] === true
  }

  return (
    <div className="space-y-3">
      {relationships.map((rel, relIndex) => {
        const colors = getColors(rel.colorKey)

        return (
          <div key={relIndex} className={cn('p-3 rounded-md border-l-4', colors.bg, colors.border)}>
            <div className={cn('font-medium mb-2 flex justify-between items-center', colors.text)}>
              <span>{rel.type}</span>
            </div>

            <CollapsibleItemList
              title="Classes"
              items={rel.classes}
              relationshipIndex={relIndex}
              section="classes"
              isExpanded={isExpanded(relIndex, 'classes')}
              toggleSection={() => toggleSection(relIndex, 'classes')}
            />

            <CollapsibleItemList
              title="Lessons"
              items={rel.lessons}
              relationshipIndex={relIndex}
              section="lessons"
              isExpanded={isExpanded(relIndex, 'lessons')}
              toggleSection={() => toggleSection(relIndex, 'lessons')}
            />
          </div>
        )
      })}
    </div>
  )
}
