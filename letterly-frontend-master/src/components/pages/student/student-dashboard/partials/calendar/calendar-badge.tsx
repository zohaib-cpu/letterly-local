import { Badge } from '@/components/ui/badge'
import { CalendarNotificationDto } from '@/services/LetterlyApi'
import { getBadgeVariant } from '@/utils/get-badge-variant'

export const CalendarBadge: React.FC<CalendarNotificationDto> = ({
  badgeName,
  badgeTextColor,
  badgeBackgroundColor
}) => {
  if (badgeTextColor && badgeBackgroundColor) {
    return (
      <Badge
        style={{
          color: badgeTextColor,
          backgroundColor: badgeBackgroundColor
        }}
      >
        {badgeName}
      </Badge>
    )
  }

  return <Badge variant={getBadgeVariant(badgeName.toLowerCase())}>{badgeName}</Badge>
}
