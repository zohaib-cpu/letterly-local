import React from 'react'

import { UploadAvatar } from './upload-avatar'
import { DocumentDto } from '@/services/LetterlyApi'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { useScope } from '@/hooks/useScope'

export type ProfileInitialsProps = {
  initials: string
  name: string
  subtitle?: string
  initialAvatar: DocumentDto | null
}

const ProfileInitials: React.FC<ProfileInitialsProps> = ({
  initials,
  name,
  subtitle,
  initialAvatar
}) => {
  const { isStudentScope } = useScope()

  return (
    <div className="flex items-center">
      {isStudentScope && (
        <Avatar className="h-28 w-28 text-4xl bg-avatar border-solid border-4 border-white text-avatar-50 font-black">
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
      )}
      {!isStudentScope && (
        <UploadAvatar initials={initials} name={'avatar'} initialAvatar={initialAvatar} />
      )}
      <div className="ml-2 mt-auto">
        <p className="text-xl font-medium text-gray-950">{name}</p>
        {subtitle && <p className="text-xs text-gray-950">{subtitle}</p>}
      </div>
    </div>
  )
}

export default ProfileInitials
