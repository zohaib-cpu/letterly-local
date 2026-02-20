import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import React from 'react'
import { useVerifyUser } from '@/components/pages/letterly-administrator/letterly-administrator-users/partials/verify-user/hooks/useVerifyUser'

export const VerifyUser: React.FC<{
  userId: string | number
  userName: string
  type: 'email' | 'phone_number'
}> = (props) => {
  const { userId, userName, type } = props
  const handleSubmit = useVerifyUser(userId, userName, type)

  return (
    <DropdownMenuItem onSelect={(e) => e.preventDefault()} onClick={handleSubmit}>
      Verify {type === 'email' ? 'email' : 'phone number'}
    </DropdownMenuItem>
  )
}
