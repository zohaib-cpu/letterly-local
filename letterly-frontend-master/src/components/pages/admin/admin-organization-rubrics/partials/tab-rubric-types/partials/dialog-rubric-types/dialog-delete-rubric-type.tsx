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
import { RubricTypeDto } from '@/services/LetterlyApi'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { useSubmitDeleteRubricType } from '@/components/pages/admin/admin-organization-rubrics/partials/tab-rubric-types/partials/dialog-rubric-types/hooks/useSubmitDeleteRubricType'

export const DialogDeleteRubricType: React.FC<RubricTypeDto> = (props) => {
  const handleSubmit = useSubmitDeleteRubricType(props)

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Delete rubric</DropdownMenuItem>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure you want to delete {props.rubricType}?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the rubric &apos;{' '}
            <b>{props.rubricType}</b> &apos; and all its associated data.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleSubmit}>Delete rubric type</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
