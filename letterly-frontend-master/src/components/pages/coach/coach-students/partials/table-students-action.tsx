import { ActionsEllipsisDropdown } from '../../../../common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import { DropdownMenuItem } from '../../../../ui/dropdown-menu'
import { Routes } from '../../../../../data/routes'
import { URL_PARAMS } from '../../../../../data/url-params'
import { useOrganization } from '../../../../../hooks/useOrganization'
import Link from 'next/link'

export const TableStudentsAction = ({ studentId }: { studentId: number }) => {
  const { organization } = useOrganization()

  const createQueryString = (studentId: number) => {
    const params = new URLSearchParams()
    params.set(URL_PARAMS.COACH_STUDENT_FILTERS, JSON.stringify([studentId.toString()]))
    return params.toString()
  }

  return (
    <ActionsEllipsisDropdown>
      <DropdownMenuItem>
        <Link
          href={`/${organization}${Routes.COACH_INSIGHTS}?${URL_PARAMS.STUDENT_ID}=${studentId}`}
        >
          Show insights
        </Link>
      </DropdownMenuItem>
      <DropdownMenuItem>
        <Link href={`/${organization}${Routes.COACH_DASHBOARD}?${createQueryString(studentId)}`}>
          Go to assignments
        </Link>
      </DropdownMenuItem>
    </ActionsEllipsisDropdown>
  )
}
