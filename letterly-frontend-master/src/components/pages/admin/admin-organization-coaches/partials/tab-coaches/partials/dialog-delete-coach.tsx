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
import { useOrganization } from '@/hooks/useOrganization'
import { useCoachDeletion } from '../hooks/useCoachDeletion'

interface DeleteCoachDialogProps {
  id: number
  fullUserName: string
  variant?: 'menuItem'
  onClose?: () => void
}

export const DialogDeleteCoach: React.FC<DeleteCoachDialogProps> = ({
  id,
  fullUserName,
  variant = 'menuItem',
  onClose
}) => {
  const { organization } = useOrganization()
  const { deleteCoachMutation } = useCoachDeletion({ onClose })

  const handleDelete = () => {
    deleteCoachMutation([id, organization])
  }

  const triggerContent = {
    menuItem: <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Delete Coach</DropdownMenuItem>
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>{triggerContent[variant]}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure you want to delete this coach?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the coach &apos;
            {fullUserName}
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
