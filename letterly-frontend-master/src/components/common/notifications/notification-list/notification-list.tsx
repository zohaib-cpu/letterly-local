'use client'

import { useAcknowledgeNotification } from '../../../../services/mutation/useAcknowledgeNotification'
import Notification from './partials/notification'

// TODO: @ts-expect-error - api types
interface NotificationListProps {
  data: any[]
}

export default function NotificationList({ data }: NotificationListProps) {
  const acknowledgeNotification = useAcknowledgeNotification()

  const handleDismiss = (id: number) => {
    acknowledgeNotification.mutate([id])
  }

  if (data.length === 0) {
    return <p className="text-gray-500 text-sm">You are all set. No new notifications.</p>
  }

  return (
    <div className="space-y-2">
      {data.map((notification) => (
        <Notification
          key={notification.id}
          id={notification.id}
          title={notification.notificationString || ''}
          showDismiss={!notification.acknowledged}
          badge={notification.emailStatus.emailStatus}
          onDismiss={handleDismiss}
        />
      ))}
    </div>
  )
}
