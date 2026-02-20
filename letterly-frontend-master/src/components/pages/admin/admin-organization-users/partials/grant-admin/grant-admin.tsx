import React from 'react'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { useEnableAdmin } from '@/components/pages/admin/admin-organization-users/partials/grant-admin/hooks/useEnableAdmin'
import { useScope } from '@/hooks/useScope'

export interface GrantAdminProps {
  type: 'local-admin' | 'local-super-admin'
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
      Grant {type === 'local-super-admin' ? 'Local Super Administrator' : 'Local Administrator '}
    </DropdownMenuItem>
  )
}

export const GrantAdminWrapper: React.FC<Omit<GrantAdminProps, 'type'>> = (props) => {
  const { isSuperAdministratorScope, isLetterlyAdministratorScope } = useScope()

  return (
    <>
      {(isSuperAdministratorScope || isLetterlyAdministratorScope) && (
        <GrantAdmin {...props} type="local-super-admin" />
      )}
      <GrantAdmin {...props} type="local-admin" />
    </>
  )
}
