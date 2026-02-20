import React from 'react'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'

export type BannerInitialsProps = {
  initials: string
  name: string
  subtitle?: string
}

export const BannerInitials: React.FC<BannerInitialsProps> = ({ initials, name, subtitle }) => {
  return (
    <div className="flex items-center">
      <Avatar className="h-28 w-28 text-4xl bg-avatar border-solid border-4 border-white text-avatar-50 font-black">
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
      <div className="ml-2 mt-auto">
        <p className="text-xl font-medium text-gray-950">{name}</p>
        {subtitle && <p className="text-xs text-gray-950">{subtitle}</p>}
      </div>
    </div>
  )
}
