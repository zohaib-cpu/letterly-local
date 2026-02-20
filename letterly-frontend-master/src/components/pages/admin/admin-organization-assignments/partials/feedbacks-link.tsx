import { Routes } from '@/data/routes'
import { URL_PARAMS } from '@/data/url-params'
import { useScope } from '@/hooks/useScope'
import Link from 'next/link'
import { TABS_IDS } from '../../admin-organization-activity-history/consts'

export const FeedbacksLink = () => {
  const { currentScope } = useScope()

  const params = new URLSearchParams({
    [URL_PARAMS.ACTIVE_TAB]: TABS_IDS.ALL_ASSIGNMENTS,
    [URL_PARAMS.PAGE]: '1',
    // TODO: TBC best option to handle enums?
    [URL_PARAMS.SUBMISSION_USAGE_TYPE]: JSON.stringify(['2'])
  })

  return (
    <Link href={`${currentScope}${Routes.ACTIVITY_HISTORY}?${params}`} className="w-full">
      Show Feedbacks
    </Link>
  )
}
