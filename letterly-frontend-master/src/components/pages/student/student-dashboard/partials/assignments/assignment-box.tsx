import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Routes } from '@/data/routes'
import { AssignmentDto } from '@/services/LetterlyApi'
import { cn } from '@/utils/cn'
import { Monitor, FileText, Book, Bookmark } from 'lucide-react'
import Link from 'next/link'
import { getBadgeVariant } from '../../../../../../utils/get-badge-variant'
import { format } from 'date-fns'
import { useSubmitToggleBookmark } from '../../hooks/useSubmitToggleBookmark'
import { BOOKMARK_TYPE } from '@/data/bookmark-type'
import { URL_PARAMS } from '@/data/url-params'

const assignmentIcons: Record<string, React.ReactElement> = {
  lesson: <Monitor className="w-5 h-5 mr-2 pl-1" />,
  worksheet: <FileText className="w-5 h-5 mr-2 pl-1" />,
  essay: <Book className="w-5 h-5 mr-2 pl-1" />
}

const getAssignmentIcon = (type: string): React.ReactElement => {
  return assignmentIcons[type.toLowerCase()] || null
}

const AssignmentBox: React.FC<{
  assignment: AssignmentDto
  isButtonDisabled: boolean
  currentScope: string
}> = ({ assignment, isButtonDisabled, currentScope }) => {
  const {
    assignmentType,
    assignmentStatus,
    assignmentName,
    dueDate,
    bookmarkId,
    id,
    assignmentDescription,
    class: classInfo,
    classTopic
  } = assignment

  const toggleBookmark = useSubmitToggleBookmark(
    bookmarkId,
    id,
    assignmentName,
    BOOKMARK_TYPE.ASSIGNMENT,
    assignmentDescription
  )

  return (
    <Card className="p-4">
      <div className="flex justify-between items-center mb-2">
        <Badge variant={getBadgeVariant(assignmentType.assignmentType)} size="menu">
          {getAssignmentIcon(assignmentType.assignmentType)} {assignmentType.assignmentType}
        </Badge>
        <Button
          disabled={isButtonDisabled}
          className={cn('rounded px-2.5 py-2 cursor-pointer bg-gray-100 hover:bg-gray-200')}
          onClick={toggleBookmark}
          aria-label={bookmarkId != null ? 'Remove from bookmarks' : 'Add to bookmarks'}
        >
          <Bookmark
            className={cn('h-4 w-4 font-normal text-primary', {
              'fill-primary': bookmarkId
            })}
          />
        </Button>
      </div>
      <CardContent className="p-0">
        <div className="text-others-orange text-sm font-bold mb-1">
          {assignmentStatus?.assignmentOverallStatusType?.displayText || 'No Status'}
        </div>
        <h3 className="text-sm font-semibold mb-1">{assignmentName}</h3>
        <div className="flex flex-col gap-1 mb-2">
          <p className="text-xs text-gray-600">
            {classInfo?.className && (
              <span className="after:content-['·'] after:mx-1">{classInfo.className}</span>
            )}
            {classTopic?.title && <span>{classTopic.title}</span>}
          </p>
          <p className="text-xs">Due {format(new Date(dueDate), 'MM/dd/yy')}</p>
        </div>
        <Button variant="secondary" size="secondary">
          <Link
            href={`${currentScope}${Routes.CURRENT_SCOPE_ASSIGNMENTS}?${URL_PARAMS.ASSIGNMENT_ID}=${id}`}
          >
            Let`s Go
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}

export default AssignmentBox
