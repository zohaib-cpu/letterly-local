import { AssignmentDto } from '@/services/LetterlyApi'
import { useResetAssignment } from '@/components/pages/coach/coach-dashboard/hooks/useResetAssignment'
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
import { useStudentId } from '@/hooks/useStudentId'

export const StudentResetButton = ({ data }: { data: AssignmentDto }) => {
  const { id, classTopic, assignmentStatus, assignmentName } = data
  const { studentId } = useStudentId()

  // In student assignments context, class data is nested under classTopic.class
  const classData = classTopic?.class
  const classId = classData?.id || 0
  const userId = studentId || assignmentStatus?.user?.id || 0

  const { handleAssignmentReset } = useResetAssignment(id, classId, classTopic.id, userId)

  // Early return if required data is missing
  if (!userId || !classId) {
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
