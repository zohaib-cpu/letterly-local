import { ColumnDef } from '@tanstack/react-table'
import { ActionsCoach } from './actions-coach'
import { AdminCoachDto } from '@/services/LetterlyApi'

// TODO: tags?
export const columns: ColumnDef<AdminCoachDto>[] = [
  {
    accessorKey: 'firstName',
    header: 'First Name'
  },
  {
    accessorKey: 'lastName',
    header: 'Last Name'
  },
  {
    accessorKey: 'organization.organizationName',
    header: 'Organizations'
  },
  {
    accessorKey: 'userEmail.email',
    header: 'Email address'
  },
  {
    id: 'classes',
    header: 'Classes',
    cell: ({ row }) => {
      const classes = row.original.classes

      return classes?.length ? (
        <div className="flex flex-col gap-1">
          {classes.map((item) => (
            <div key={item.id}>{`${item.className}`}</div>
          ))}
        </div>
      ) : (
        '-'
      )
    }
  },
  {
    accessorKey: 'userPhone.phoneNumber',
    header: 'Phone number'
  },
  {
    header: 'State, Country',
    cell: ({ row }) => {
      const state = row.original.stateProvince?.stateName
      const country = row.original.country?.code

      if (!state && !country) return null

      return (
        <div>
          {state && `${state}, `}
          {country}
        </div>
      )
    }
  },
  {
    // accessorKey: 'status',
    header: 'Tags'
    // cell: ({ row }) => (
    //   <Badge variant={getBadgeVariant(row.original.userLinkStatus.status)} className="px-2">
    //     {row.original.userLinkStatus.status.toLowerCase()}
    //   </Badge>
    // )
  },
  {
    id: 'actions',
    header: '',
    cell: ({ row }) => <ActionsCoach data={row.original} />
  }
]
