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
import { RubricNameDto } from '@/services/LetterlyApi'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { useSubmitDeleteRubricName } from '@/components/pages/admin/admin-organization-rubrics/partials/tab-rubrics/partials/rubric-names-dialog/hooks/useSubmitDeleteRubricName'
import ErrorMessage from '@/components/common/form/components/error-message'

export const DialogDeleteRubricName: React.FC<RubricNameDto> = (props) => {
  const handleSubmit = useSubmitDeleteRubricName(props)
  const isOwners = props.owners && props.owners?.length > 0

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Delete rubric</DropdownMenuItem>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure you want to delete {props.rubricName}?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the rubric &apos;{' '}
            <b>{props.rubricName}</b> &apos; and all its associated data.
          </AlertDialogDescription>
          {isOwners && (
            <ErrorMessage className="mt-4">
              This rubric cannot be deleted because it has assigned owners. Please remove all owners
              first.
            </ErrorMessage>
          )}
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction disabled={isOwners} onClick={handleSubmit}>
            Delete rubric
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
