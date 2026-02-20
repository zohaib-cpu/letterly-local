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
import { useStudentNoteDeletion } from './hooks/useStudentNoteDeletion'

interface DeleteStudentNoteDialogProps {
  id: number
  title: string
  variant?: 'menuItem'
}

export const DeleteStudentNoteDialog: React.FC<DeleteStudentNoteDialogProps> = ({
  id,
  title,
  variant = 'menuItem'
}) => {
  const { organization } = useOrganization()
  const { deleteStudentNoteMutation } = useStudentNoteDeletion()

  const handleDelete = () => {
    deleteStudentNoteMutation([id, organization])
  }

  const triggerContent = {
    menuItem: <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Delete</DropdownMenuItem>
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>{triggerContent[variant]}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure you want to delete this note?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the note &apos;{title}
            &apos;.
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
