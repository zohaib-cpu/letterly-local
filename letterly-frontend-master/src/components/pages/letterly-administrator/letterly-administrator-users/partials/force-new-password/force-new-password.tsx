import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import React from 'react'
import { useSubmitForceNewPassword } from './hooks/useSubmitForceNewPassword'

export const ForceNewPassword: React.FC<{
  userId: string | number
  userName: string
}> = (props) => {
  const { userId, userName } = props
  const handleSubmit = useSubmitForceNewPassword(userId, userName)

  return (
    <DropdownMenuItem onSelect={(e) => e.preventDefault()} onClick={handleSubmit}>
      Force new password
    </DropdownMenuItem>
  )
}
