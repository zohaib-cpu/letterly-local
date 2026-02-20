import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { DialogDeleteCoach } from './dialog-delete-coach'
import { AdminCoachDto } from '@/services/LetterlyApi'
import { EditCoach } from '../../coach-dialog/edit-coach'
import { CoachDetailsDialog } from '../../coach-dialog/coach-details-dialog'
import { URL_PARAMS } from '@/data/url-params'
import Link from 'next/link'
import { Routes } from '@/data/routes'
import { TABS_IDS } from '../../../consts'
import { useScope } from '@/hooks/useScope'

const createQueryString = (coachId: number) => {
  const params = new URLSearchParams()
  params.set(URL_PARAMS.ACTIVE_TAB, TABS_IDS.COACH_STUDENTS)
  params.set(URL_PARAMS.COACH_ID, String(coachId))
  return params.toString()
}

export const ActionsCoach = ({ data }: { data: AdminCoachDto }) => {
  const { currentScope } = useScope()

  return (
    <ActionsEllipsisDropdown>
      <DropdownMenuItem>
        <Link href={`${currentScope}${Routes.ADMIN_COACHES}?${createQueryString(data.id)}`}>
          Show Students
        </Link>
      </DropdownMenuItem>
      <CoachDetailsDialog data={data} />
      <EditCoach data={data} />
      <DialogDeleteCoach id={data.id} fullUserName={data.fullUserName} />
    </ActionsEllipsisDropdown>
  )
}
