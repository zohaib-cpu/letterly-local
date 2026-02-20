import React from 'react'
import { useEnableAdmin } from '@/components/pages/letterly-administrator/letterly-administrator-users/partials/grant-admin/hooks/useEnableAdmin'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'

export interface GrantAdminProps {
  type: 'local-admin' | 'local-super-admin' | 'letterly-admin'
  userId: number
  userName: string
}
export const GrantAdmin: React.FC<GrantAdminProps> = (props) => {
  const { type, userName, userId } = props

  const handleSubmit = useEnableAdmin({
    type,
    userId,
    userName
  })

  return (
    <DropdownMenuItem onSelect={(e) => e.preventDefault()} onClick={handleSubmit}>
      Grant{' '}
      {type === 'letterly-admin'
        ? 'Letterly Administrator'
        : type === 'local-super-admin'
          ? 'Local Super Administrator'
          : 'Local Administrator '}
    </DropdownMenuItem>
  )
}
