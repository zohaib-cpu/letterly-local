import { BellRing } from 'lucide-react'

import { Badge } from '../../../../ui/badge'
import { Button } from '../../../../ui/button'
import { getBadgeVariant } from '../../../../../utils/get-badge-variant'

import { cn } from '../../../../../utils/cn'

type NotificationProps = {
  id: number
  title: string
  badge: string
  showDismiss: boolean
  onDismiss: (id: number) => void
}

export default function Notification(props: NotificationProps) {
  const { badge, title, id, showDismiss, onDismiss } = props

  return (
    <div
      className={cn('flex items-center p-4 bg-white rounded-lg border border-gray-200 gap-2', {
        'opacity-70': !showDismiss
      })}
    >
      <div className="h-6 w-6 bg-primary-50 rounded-md flex justify-center items-center">
        <BellRing className="text-primary" size={16} />
      </div>
      <p className="text-gray-950 font-normal text-xs">{title}</p>
      <Badge variant={getBadgeVariant(badge)} className="ml-auto text-nowrap">
        {badge}
      </Badge>
      {showDismiss && (
        <Button onClick={() => onDismiss(id)} variant="ghost" size="ghost">
          Dismiss
        </Button>
      )}
    </div>
  )
}
