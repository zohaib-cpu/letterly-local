import { BellRing } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { useRedirectLink } from '../../../../../hooks/useRedirectLink'
import { useScope } from '../../../../../hooks/useScope'
import { useWordMatching } from '../hooks/useWordMatching'
import { SearchResultDto } from '../../../../../services/LetterlyApi'
import { format } from 'date-fns'

interface ResultsListItemProps extends SearchResultDto {
  query: string
  organization: string
}

export const ResultListItem: React.FC<ResultsListItemProps> = (props) => {
  const { type, name: title, createdAt: date, query, organization, classId, assignmentId } = props
  const { isCoachScope, isStudentScope } = useScope()

  const { link } = useRedirectLink({
    id: type === 'class' ? classId : assignmentId,
    isCoachScope,
    isStudentScope,
    type,
    title,
    organization
  })

  return (
    <Link href={link}>
      <div className="flex items-center p-4 bg-white rounded-lg border border-gray-200">
        <div className="h-6 w-6 bg-primary-50 rounded-md flex justify-center items-center">
          <BellRing className="text-primary" size={16} />
        </div>
        <div className="ml-4">
          <p className="text-gray-950 font-normal text-sm">
            <HighlightedText text={title} query={query} />
          </p>
          <div className="flex gap-1 items-center">
            <p className="text-gray-500 font-medium text-[10px]">{type}</p>
            <span className="text-gray-500 font-medium text-[10px]">|</span>
            <p className="text-gray-500 font-medium text-[10px]">
              {format(date, 'MM/dd/yyyy hh:mm a')}
            </p>
          </div>
        </div>
      </div>
    </Link>
  )
}

interface HighlightedTextProps {
  text: string
  query: string | null
  highlightClassName?: string
}

export const HighlightedText: React.FC<HighlightedTextProps> = ({
  text,
  query,
  highlightClassName = 'font-bold'
}) => {
  const words = useWordMatching({ text, query })

  return (
    <React.Fragment>
      {words.map((word, index) => (
        <span key={index} className={word.isMatch ? highlightClassName : undefined}>
          {word.word}
        </span>
      ))}
    </React.Fragment>
  )
}
