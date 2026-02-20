'use client'

import React from 'react'
import { useClassData } from '../hooks/useClassData'
import { useCoachImageError } from '../hooks/useCoachImageError'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { User } from 'lucide-react'

export const CoachInformation: React.FC = () => {
  const { rawData, isPending, isError } = useClassData()
  const coach = rawData?.coach
  const { coachImageError, setCoachImageError } = useCoachImageError(
    coach?.id,
    coach?.profilePicture
  )

  if (isPending || isError || !rawData || !coach) {
    return null
  }

  const getCoachInitials = () => {
    if (coach.firstName && coach.lastName) {
      return `${coach.firstName.slice(0, 1)}${coach.lastName.slice(0, 1)}`.toUpperCase()
    }

    const fullName = coach.fullUserName?.trim()
    if (!fullName) {
      return ''
    }

    const words = fullName.split(/\s+/).filter(Boolean)
    if (words.length >= 2) {
      return `${words[0].slice(0, 1)}${words[words.length - 1].slice(0, 1)}`.toUpperCase()
    }

    return words[0].slice(0, 2).toUpperCase()
  }

  const coachInitials = getCoachInitials()
  const coachName =
    coach.fullUserName || `${coach.firstName || ''} ${coach.lastName || ''}`.trim() || 'Coach'

  return (
    <div className="w-full rounded-lg pt-[10px]">
      <div className="flex items-center gap-3">
        <Avatar className="h-12 w-12 flex-shrink-0">
          {coach.profilePicture && !coachImageError ? (
            <AvatarImage
              src={coach.profilePicture}
              alt={coachName}
              onError={() => setCoachImageError(true)}
            />
          ) : (
            <AvatarFallback className="bg-avatar text-avatar-50 flex items-center justify-center font-black">
              {coachInitials ? (
                <span className="text-lg" aria-label={`${coachName} initials`}>
                  {coachInitials}
                </span>
              ) : (
                <User className="h-6 w-6" />
              )}
            </AvatarFallback>
          )}
        </Avatar>
        <div className="flex flex-col flex-1 min-w-0">
          <span className="text-sm text-white">
            Instructor:{' '}
            {coachName}
          </span>
          {coach.bioDescription && (
            <span className="text-sm text-white mt-1">{coach.bioDescription}</span>
          )}
        </div>
      </div>
    </div>
  )
}
