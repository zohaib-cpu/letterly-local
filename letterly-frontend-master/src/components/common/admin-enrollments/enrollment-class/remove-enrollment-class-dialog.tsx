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
import { useRemoveStudentEnrollmentClass } from './hooks/useRemoveStudentEnrollmentClass'
import { useStudentId } from '@/hooks/useStudentId'

interface RemoveEnrollmentStudentClassDialogProps {
  id: number
  className: string
}

export const RemoveEnrollmentStudentClassDialog: React.FC<
  RemoveEnrollmentStudentClassDialogProps
> = ({ id, className }) => {
  const { studentId } = useStudentId()
  const { organization } = useOrganization()
  const { removeStudentEnrollmentClassMutation } = useRemoveStudentEnrollmentClass()

  const handleDelete = () => {
    removeStudentEnrollmentClassMutation([
      organization,
      {
        classId: id,
        studentId: studentId
      }
    ])
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
          Remove Class Enrollment
        </DropdownMenuItem>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Are you sure you want to delete this class enrollment?
          </AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the class enrollment &apos;
            {className}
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
