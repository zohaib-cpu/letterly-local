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
import { useProgramDeletion } from './hooks/useProgramDeletion'
import { Button } from '@/components/ui/button'
import { Trash2 } from 'lucide-react'
import { useOrganization } from '@/hooks/useOrganization'

interface DeleteProgramDialogProps {
  id: number
  programName: string
  variant?: 'menuItem' | 'button'
  onClose?: () => void
}

export const DeleteProgramDialog: React.FC<DeleteProgramDialogProps> = ({
  id,
  programName,
  variant = 'menuItem',
  onClose
}) => {
  const { organization } = useOrganization()
  const { removeProgram } = useProgramDeletion({ onClose })

  const handleDelete = () => {
    removeProgram([id, organization])
  }

  const triggerContent = {
    menuItem: <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Delete</DropdownMenuItem>,
    button: (
      <Button type="button" variant="icon" className="mr-auto pl-0 gap-2">
        <Trash2 /> Delete Program
      </Button>
    )
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>{triggerContent[variant]}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure you want to delete this program?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the program &apos;
            {programName}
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
