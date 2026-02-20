import { Button } from '@/components/ui/button'
import { useParentChildDetails } from '../../../../../../hooks/useParentChildDetails'
import { useScope } from '../../../../../../hooks/useScope'
import AssignmentBox from './assignment-box'
import Link from 'next/link'
import { Routes } from '@/data/routes'
import { useStudentGlobalAssignments } from '@/services/query/useStudentGlobalAssignments'
import { useOrganization } from '@/hooks/useOrganization'
import { AssignmentDto } from '@/services/LetterlyApi'
import { ViewLoadingClasses } from '@/components/common/view-loading/view-loading-classes'
import { ViewError } from '@/components/common/view-error/view-error'

// need to be out of headerComponent to avoid unnecessary re-renders
const CURRENT_DATE = new Date().toISOString()

const UpcomingAssignments = () => {
  const { organization } = useOrganization()
  const { parentHeaders } = useParentChildDetails()
  const { currentScope, isParentScope } = useScope()

  const { data, error, isError, isPending } = useStudentGlobalAssignments([
    organization,
    {
      take: 3,
      active: true,
      order: 'DESC',
      dueDateFrom: CURRENT_DATE
    },
    { headers: parentHeaders }
  ])

  if (isPending) {
    return (
      <ViewLoadingClasses
        itemsCount={2}
        size="medium"
        className="mt-4 grid grid-cols-1 md:grid-cols-1 gap-5"
      />
    )
  }

  if (isError) {
    return <ViewError error={error} />
  }

  if (data.rawData.data.length === 0) {
    return null
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-4 justify-between items-start flex-wrap mb-3">
        <h2 className="text-base font-bold">Upcoming Assignments</h2>
        <Button variant="secondary" size="secondary">
          <Link href={`${currentScope}${Routes.CURRENT_SCOPE_ASSIGNMENTS}`}>
            See All Assignments
          </Link>
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data?.rawData.data.map((assignment: AssignmentDto) => (
          <AssignmentBox
            currentScope={currentScope}
            key={assignment.id}
            assignment={assignment}
            isButtonDisabled={isParentScope}
          />
        ))}
      </div>
    </div>
  )
}

export default UpcomingAssignments
