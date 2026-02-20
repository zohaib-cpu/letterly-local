import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { Routes } from '@/data/routes'
import { URL_PARAMS } from '@/data/url-params'
import Link from 'next/link'
import { TABS_IDS } from '../../../admin/admin-organization-activity-history/consts'
import {
  EditOrganization,
  RemoveOrganization,
  ViewOrganizationDetails
} from '@/components/pages/letterly-administrator/letterly-administrator-organizations/partials/organization-dialog'
import { OrganizationDto } from '@/services/LetterlyApi'

interface OrganizationActionsProps {
  data: OrganizationDto
}

const feedbackParam = new URLSearchParams({
  [URL_PARAMS.ACTIVE_TAB]: TABS_IDS.ALL_ASSIGNMENTS,
  [URL_PARAMS.PAGE]: '1',
  // TODO: TBC best option to handle enums?
  [URL_PARAMS.SUBMISSION_USAGE_TYPE]: JSON.stringify(['2'])
})

const submissionsTabParam = new URLSearchParams({
  [URL_PARAMS.ACTIVE_TAB]: TABS_IDS.ALL_ASSIGNMENTS
})

export const OrganizationActions = ({ data }: OrganizationActionsProps) => {
  const { id, organizationName, organizationShortName } = data
  const basePath = `${Routes.LETTERLY_ADMINISTRATOR_DASHBOARD}/${organizationShortName}`

  return (
    <ActionsEllipsisDropdown>
      <DropdownMenuItem>
        <Link href={`${basePath}${Routes.CLASSES}`} className="w-full">
          Classes
        </Link>
      </DropdownMenuItem>
      <DropdownMenuItem>
        <Link href={`${basePath}${Routes.ASSIGNMENTS}`} className="w-full">
          Assignments
        </Link>
      </DropdownMenuItem>
      <DropdownMenuItem>
        <Link
          href={`${basePath}${Routes.ACTIVITY_HISTORY}?${submissionsTabParam}`}
          className="w-full"
        >
          Submissions
        </Link>
      </DropdownMenuItem>
      <DropdownMenuItem>
        <Link href={`${basePath}${Routes.ACTIVITY_HISTORY}?${feedbackParam}`} className="w-full">
          Feedback
        </Link>
      </DropdownMenuItem>
      <DropdownMenuItem>
        <Link href={`${basePath}${Routes.ADMIN_ALL_USERS}`} className="w-full">
          Users
        </Link>
      </DropdownMenuItem>
      <ViewOrganizationDetails {...data} />
      <EditOrganization {...data} />
      <RemoveOrganization id={id} name={organizationName} />
    </ActionsEllipsisDropdown>
  )
}
