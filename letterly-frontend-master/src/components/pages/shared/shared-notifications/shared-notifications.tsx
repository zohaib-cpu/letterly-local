import Tabs from '../../../common/tabs/tabs'
import { TabEmailActivity } from './partials/tab-email-activity/tab-email-activity'
import { TabEvents } from './partials/tab-events/tab-events'
import { URL_PARAMS } from '@/data/url-params'

export const SharedNotifications = () => {
  const tabsData = [
    {
      label: 'Events',
      id: 'events',
      content: <TabEvents />
    },
    {
      label: 'Email Activity',
      id: 'email-activity',
      content: <TabEmailActivity />
    }
  ]

  return (
    <>
      <h1 className="font-medium mb-2">Notifications</h1>
      <p className="text-sm mb-6">
        Below you can find list of notifications with all relevant informations and updates.
      </p>
      <Tabs tabs={tabsData} paramName={URL_PARAMS.ACTIVE_TAB} />
    </>
  )
}
