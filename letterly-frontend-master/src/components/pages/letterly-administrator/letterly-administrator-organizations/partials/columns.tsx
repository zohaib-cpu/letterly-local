import { ColumnDef } from '@tanstack/react-table'

import { OrganizationDto } from '../../../../../services/LetterlyApi'
import { Badge } from '@/components/ui/badge'
import { getBadgeVariant } from '@/utils/get-badge-variant'
import { OrganizationActions } from './organizations-actions'

export const columns: ColumnDef<OrganizationDto>[] = [
  {
    accessorKey: 'organizationName',
    header: 'Organization Name'
  },
  {
    accessorKey: 'organizationShortName',
    header: 'Short name'
  },
  {
    accessorKey: 'organizationCategory.organizationCategoryName',
    header: 'Organization category'
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const { active } = row.original
      const status = active ? 'Active' : 'Inactive'

      return (
        <Badge variant={getBadgeVariant(status)} size="table">
          {status}
        </Badge>
      )
    }
  },
  {
    accessorKey: 'studentCount',
    header: 'Students'
  },
  {
    accessorKey: 'coachCount',
    header: 'Coaches'
  },
  {
    accessorKey: 'active',
    header: 'Active'
  },
  {
    accessorKey: 'meetingPortal',
    header: 'Meeting portal'
  },
  {
    accessorKey: 'isTemplate',
    header: 'Template'
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      return <OrganizationActions data={row.original} />
    },
    header: ''
  }
]
