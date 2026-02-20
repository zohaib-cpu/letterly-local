import React, { useState } from 'react'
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
import { Button } from '@/components/ui/button'
import { Trash2, Loader2 } from 'lucide-react'
import { useOrganization } from '@/hooks/useOrganization'
import { useAssignmentDeletion } from './hooks/useAssignmentDeletion'

interface DeleteAssignmentDialogProps {
  id: number
  classId: number
  classTopicId: number
  name: string
  variant?: 'menuItem' | 'button'
  onClose?: () => void
  buttonClassName?: string
  title?: string
}

export const DeleteAssignmentDialog: React.FC<DeleteAssignmentDialogProps> = ({
  id,
  classId,
  classTopicId,
  name,
  variant = 'menuItem',
  onClose,
  buttonClassName,
  title
}) => {
  const { organization } = useOrganization()
  const [open, setOpen] = useState(false)
  
  const handleClose = () => {
    setOpen(false)
    if (onClose) {
      onClose()
    }
  }
  
  const { deleteAssignmentMutation, isPending } = useAssignmentDeletion({ onClose: handleClose })

  const handleDelete = () => {
    deleteAssignmentMutation([id, organization, classId, classTopicId])
  }

  const triggerContent = {
    menuItem: <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Delete</DropdownMenuItem>,
    button: (
      <Button
        type="button"
        variant={buttonClassName ? 'ghost' : 'icon'}
        className={buttonClassName || 'mr-auto pl-0 gap-2'}
        title={title || 'Delete'}
      >
        <Trash2 size={16} />
      </Button>
    )
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>{triggerContent[variant]}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure you want to delete this assignment?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the assignment &apos;{name}
            &apos; and all its associated data.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete} disabled={isPending}>
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Deleting...
              </>
            ) : (
              'Delete'
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
