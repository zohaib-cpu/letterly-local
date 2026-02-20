import { AssignmentDto } from '@/services/LetterlyApi'
import { useResetAssignment } from '../hooks/useResetAssignment'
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
import React from 'react'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'

export const ResetButton = ({ data }: { data: AssignmentDto }) => {
  const { id, class: classData, classTopic, assignmentStatus, assignmentName } = data

  const { handleAssignmentReset } = useResetAssignment(
    id,
    classData?.id || 0,
    classTopic.id,
    assignmentStatus?.user?.id || 0
  )

  // Early return if required data is missing
  if (!assignmentStatus?.user?.id || !classData?.id) {
    return null
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <DropdownMenuItem onSelect={async (e) => e.preventDefault()}>Reset</DropdownMenuItem>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure you want to reset {assignmentName} data?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently reset the {assignmentName} and all
            its associated data.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleAssignmentReset}>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
