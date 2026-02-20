import { ColumnDef } from '@tanstack/react-table'

import { AdminUserDto } from '@/services/LetterlyApi'
import { UserActions } from '@/components/pages/admin/admin-organization-users/partials/user-actions'
import { BtnSendVerificationLnk } from '@/components/pages/admin/admin-organization-users/partials/btn-send-verification-lnk'
import { AccessCodeCell } from './access-code-cell'
import { StatusBadge } from '@/components/common/status-badge/status-badge'

export const columns: ColumnDef<AdminUserDto>[] = [
  {
    accessorKey: 'firstName',
    header: 'First Name'
  },
  {
    accessorKey: 'lastName',
    header: 'Last Name'
  },
  {
    accessorKey: 'userTypeId',
    header: 'User Type',
    cell: ({ row }) => {
      return row.original.userType.userType
    }
  },
  {
    accessorKey: 'email',
    header: 'Email address',
    cell: ({ row }) => {
      return (
        <div className="flex flex-col flex-wrap">
          {row.original.userEmail.email}
          {!row.original.userEmail?.validated ? (
            <BtnSendVerificationLnk
              deliveryMedium="EMAIL"
              username={row.original.userEmail.email}
            />
          ) : (
            <span className="text-xs text-gray-400">Verified</span>
          )}
        </div>
      )
    }
  },
  {
    accessorKey: 'phone',
    header: 'Phone number',
    cell: ({ row }) => {
      return (
        <div className="flex flex-col flex-wrap">
          {row.original.userPhone?.phoneNumber ?? '-'}
          {row.original.userPhone ? (
            !row.original?.userPhone?.validated ? (
              <BtnSendVerificationLnk
                deliveryMedium="PHONE"
                username={row.original.userPhone.phoneNumber}
              />
            ) : (
              <span className="text-xs text-gray-400">Verified</span>
            )
          ) : undefined}
        </div>
      )
    }
  },
  {
    accessorKey: 'globalToken',
    header: 'Access Code',
    cell: ({ row }) => {
      return <AccessCodeCell code={row.original.globalToken} />
    }
  },
  {
    accessorKey: 'active',
    header: 'Status',
    cell: ({ row }) => (
      <StatusBadge fallbackActive={row.original?.active} showConsistencyWarning={false} />
    )
  },
  {
    id: 'actions',
    header: '',
    cell: ({ row }) => <UserActions data={row.original} />
  }
]
