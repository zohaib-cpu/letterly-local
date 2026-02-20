import { ColumnDef } from '@tanstack/react-table'
import { Badge } from '@/components/ui/badge'
import { AdminUserDto } from '@/services/LetterlyApi'
import { getBadgeVariant } from '@/utils/get-badge-variant'
import { BtnSendVerificationLnk } from '@/components/pages/letterly-administrator/letterly-administrator-users/partials/btn-send-verification-lnk'
import { UserActions } from '@/components/pages/letterly-administrator/letterly-administrator-users/partials/user-actions'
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
    accessorKey: 'active',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.original.active
      const statusText = status ? 'Active' : 'Inactive'

      return (
        <Badge variant={getBadgeVariant(statusText)} className="px-2">
          {statusText}
        </Badge>
      )
    }
  },
  {
    accessorKey: 'userRoleTypes',
    header: 'User Role Types',
    cell: ({ row }) => {
      const userTypeRoles = row.original.userRoleTypes
      return (
        <ul>
          {userTypeRoles.map((el) => {
            return <li key={el.id}>{el.roleTypeName}</li>
          })}
        </ul>
      )
    }
  },
  {
    id: 'actions',
    header: '',
    cell: ({ row }) => <UserActions data={row.original} />
  }
]
