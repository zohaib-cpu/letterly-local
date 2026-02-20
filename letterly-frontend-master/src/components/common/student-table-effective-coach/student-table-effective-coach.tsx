import { CoachesDto, CoachWithLabelDto } from '@/services/LetterlyApi'
import React from 'react'

interface StudentTableEffectiveCoachProps {
  coaches: CoachesDto | undefined
}

export const StudentTableEffectiveCoach: React.FC<StudentTableEffectiveCoachProps> = ({
  coaches
}) => {
  if (!coaches) {
    return <></>
  }

  const entries = Object.entries(coaches)
  const effectiveCoach = entries
    .filter((entry): entry is [string, CoachWithLabelDto] => {
      const [_, value] = entry
      return value.isEffective === true
    })
    .map(([_, value]) => value.value)[0]

  return <>{effectiveCoach?.fullUserName ?? 'N/A'}</>
}
