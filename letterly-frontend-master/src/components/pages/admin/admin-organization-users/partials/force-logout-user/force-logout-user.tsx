import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import React from 'react'
import { useForceLogoutUser } from './hooks/useForceLogoutUser'

export const ForceLogoutUser: React.FC<{
  userId: string | number
  userName: string
}> = (props) => {
  const { userId, userName } = props
  const handleSubmit = useForceLogoutUser(userId, userName)

  return (
    <DropdownMenuItem onSelect={(e) => e.preventDefault()} onClick={handleSubmit}>
      Force logout
    </DropdownMenuItem>
  )
}
