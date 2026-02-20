import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { DialogKnowledgePointOwnerCreate } from './dialog-knowledge-point-owner/dialog-knowledge-point-create'
import { DialogCopyRelationCreate } from './dialog-copy-relation/dialog-copy-relation-create'

export const AssignOwnerAction = () => {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button>+ Assign Owner</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-full text-base">
        <DialogKnowledgePointOwnerCreate />
        <DialogCopyRelationCreate />
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
