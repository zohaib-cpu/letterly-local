import React from 'react'
import { useClassTopics } from '@/services/query/useClassTopics'
import { useOrganization } from '@/hooks/useOrganization'
import { useClassId } from '@/hooks/useClassId'
import { useClassTopicId } from '@/hooks/useClassTopicId'
import { useRouter, useSearchParams } from 'next/navigation'
import { URL_PARAMS } from '@/data/url-params'
import { ChevronDown, BookOpen } from 'lucide-react'
import { cn } from 'utils/cn'
import { ClassTopicDto } from '@/services/LetterlyApi'

interface ClassTopicSelectorProps {
  className?: string
  onTopicChange?: (topicId: number | null) => void
}

export const ClassTopicSelector: React.FC<ClassTopicSelectorProps> = ({
  className,
  onTopicChange
}) => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { organization } = useOrganization()
  const { classId } = useClassId()
  const { classTopicId } = useClassTopicId()

  const { data, isPending, isError } = useClassTopics([
    organization,
    classId,
    {
      take: 50 // Get more topics to ensure we have all available
    }
  ])

  const topics: ClassTopicDto[] = data?.rawData || []
  const selectedTopic = topics.find((topic) => topic.id === classTopicId)

  const handleTopicSelect = (topicId: number | null) => {
    const params = new URLSearchParams(searchParams.toString())

    if (topicId) {
      params.set(URL_PARAMS.CLASS_TOPIC_ID, topicId.toString())
    } else {
      params.delete(URL_PARAMS.CLASS_TOPIC_ID)
    }

    // Navigate to the updated URL
    router.push(`?${params.toString()}`)

    // Call the optional callback
    onTopicChange?.(topicId)
  }

  if (isPending) {
    return (
      <div className={cn('animate-pulse', className)}>
        <div className="h-10 bg-gray-200 rounded-md w-64"></div>
      </div>
    )
  }

  if (isError || topics.length === 0) {
    return (
      <div className={cn('text-sm text-gray-500 italic', className)}>No class topics available</div>
    )
  }

  return (
    <div className={cn('relative', className)}>
      <label className="block text-sm font-medium text-gray-700 mb-2">Select Class Topic</label>
      <div className="relative">
        <select
          value={classTopicId || ''}
          onChange={(e) => {
            const value = e.target.value
            handleTopicSelect(value ? parseInt(value, 10) : null)
          }}
          className="w-full appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">Choose a class topic...</option>
          {topics.map((topic) => (
            <option key={topic.id} value={topic.id}>
              {topic.title}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
          <ChevronDown className="h-4 w-4 text-gray-400" />
        </div>
      </div>

      {selectedTopic && (
        <div className="mt-2 p-3 bg-blue-50 rounded-md border border-blue-200">
          <div className="flex items-center space-x-2">
            <BookOpen className="h-4 w-4 text-blue-600" />
            <div>
              <p className="text-sm font-medium text-blue-900">{selectedTopic.title}</p>
              {selectedTopic.description && (
                <p className="text-xs text-blue-700 mt-1">{selectedTopic.description}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
