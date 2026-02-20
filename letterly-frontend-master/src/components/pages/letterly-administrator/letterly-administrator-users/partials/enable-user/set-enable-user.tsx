import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import React from 'react'
import { useUpdateUserStatus } from '@/components/pages/letterly-administrator/letterly-administrator-users/partials/enable-user/hooks/useUpdateUserStatus'

export const SetEnableUser: React.FC<{
  isActive: boolean
  userId: string | number
  userName: string
}> = (props) => {
  const { isActive, userId, userName } = props
  const handleSubmit = useUpdateUserStatus(isActive, userId, userName)

  return (
    <DropdownMenuItem onSelect={(e) => e.preventDefault()} onClick={handleSubmit}>
      {!isActive ? 'Enable user' : 'Disable user'}{' '}
    </DropdownMenuItem>
  )
}
