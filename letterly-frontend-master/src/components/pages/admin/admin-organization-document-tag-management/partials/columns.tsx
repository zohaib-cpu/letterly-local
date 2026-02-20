import { ColumnDef } from '@tanstack/react-table'

import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import { EditDocumentTag } from './document-tag-dialog/edit-document-tag'
import { DeleteTagDialog } from './document-tag-dialog/delete-document-tag-dialog'
import { DocumentTagTypeDto } from '@/services/LetterlyApi'

export const columns: ColumnDef<DocumentTagTypeDto>[] = [
  {
    header: 'Tag',
    accessorKey: 'documentTagName'
  },
  {
    header: 'Value Keyword',
    accessorKey: 'keywordValue.keywordType',
    cell: (cell) => {
      return `${cell.getValue() ?? '-'}`
    }
  },
  {
    header: 'Data Type',
    accessorKey: 'attributeDataType.dataTypeName'
  },
  {
    header: 'Time',
    accessorKey: 'documentTagTypeScope.documentTagTypeScope'
  },
  {
    header: 'Required',
    accessorKey: 'isRequired'
  },
  {
    header: 'Array Value',
    accessorKey: 'arrayValue'
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      return (
        <ActionsEllipsisDropdown>
          <EditDocumentTag data={row.original} />
          <DeleteTagDialog id={row.original.id} title={row.original.documentTagName} />
        </ActionsEllipsisDropdown>
      )
    },
    header: ''
  }
]
