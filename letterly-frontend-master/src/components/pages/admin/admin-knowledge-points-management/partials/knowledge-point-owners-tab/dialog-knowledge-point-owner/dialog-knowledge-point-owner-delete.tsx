import React from 'react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger
} from '@/components/ui/alert-dialog'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { useKnowledgePointRelationDeletion } from './hooks/useKnowledgePointRelationDeletion'
import { Button } from '@/components/ui/button'
import { Trash2 } from 'lucide-react'
import { useOrganization } from '@/hooks/useOrganization'

interface DeleteKnowledgePointOwnerDialogProps {
  id: number
  knowledgePointName: string
  owner: string
  variant?: 'menuItem' | 'button'
  onClose?: () => void
}

export const DialogKnowledgePointOwnerDelete: React.FC<DeleteKnowledgePointOwnerDialogProps> = ({
  id,
  knowledgePointName,
  owner,
  variant = 'menuItem',
  onClose
}) => {
  const { organization } = useOrganization()
  const { removeKnowledgePointOwnerMutation } = useKnowledgePointRelationDeletion({ onClose })

  const handleDelete = () => {
    removeKnowledgePointOwnerMutation([id, organization])
  }

  const triggerContent = {
    menuItem: <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Delete</DropdownMenuItem>,
    button: (
      <Button type="button" variant="icon" className="mr-auto pl-0 gap-2">
        <Trash2 /> Delete
      </Button>
    )
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>{triggerContent[variant]}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure you want to delete this relation?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the relation between &apos;
            <span className="font-semibold">{knowledgePointName}</span> and{' '}
            <span className="font-semibold">{owner}</span>
            &apos; and all its associated data.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
