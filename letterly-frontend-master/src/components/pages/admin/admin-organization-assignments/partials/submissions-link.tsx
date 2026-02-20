import { Routes } from '@/data/routes'
import { URL_PARAMS } from '@/data/url-params'
import { useScope } from '@/hooks/useScope'
import Link from 'next/link'
import { TABS_IDS } from '../../admin-organization-activity-history/consts'

interface ActionLinkProps {
  title: string
}

export const SubmissionsLink = ({ title }: ActionLinkProps) => {
  const { currentScope } = useScope()

  const params = new URLSearchParams({
    [URL_PARAMS.ACTIVE_TAB]: TABS_IDS.ALL_ASSIGNMENTS,
    [URL_PARAMS.PAGE]: '1',
    [URL_PARAMS.SEARCH]: title
  })

  return (
    <Link href={`${currentScope}${Routes.ACTIVITY_HISTORY}?${params}`} className="w-full">
      Show Submissions
    </Link>
  )
}
