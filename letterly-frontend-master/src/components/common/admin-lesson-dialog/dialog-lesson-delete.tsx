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
import { Button } from '@/components/ui/button'
import { Trash2 } from 'lucide-react'
import { useClassTopicDeletion } from './hooks/useClassTopicDeletion'
import { useOrganization } from '@/hooks/useOrganization'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'

interface DeleteLessonDialogProps {
  classId: number
  id: number
  title: string
  variant?: 'button' | 'outlinedButton' | 'dropdownButton'
  onClose?: () => void
}

export const DialogLessonDelete: React.FC<DeleteLessonDialogProps> = ({
  classId,
  id,
  title,
  variant = 'button',
  onClose
}) => {
  const { organization } = useOrganization()
  const { removeClassTopicMutation } = useClassTopicDeletion({ onClose })

  const handleDelete = () => {
    removeClassTopicMutation([id.toString(), organization, classId])
  }

  const triggerContent = {
    button: (
      <Button type="button" variant="icon" className="mr-auto pl-0 gap-2">
        <Trash2 /> Remove Lesson
      </Button>
    ),
    outlinedButton: (
      <Button variant="outlined" className={`gap-2`}>
        <Trash2 size={14} /> Remove Lesson
      </Button>
    ),
    dropdownButton: (
      <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Remove Lesson</DropdownMenuItem>
    )
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>{triggerContent[variant]}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure you want to delete this lesson?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the lesson &apos;{title}
            &apos; and all its associated data including.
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
