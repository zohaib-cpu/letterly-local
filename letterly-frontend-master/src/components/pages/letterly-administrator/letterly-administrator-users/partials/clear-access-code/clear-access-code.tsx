import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import React from 'react'
import { useSubmitClearAccessCode } from './hooks/useSubmitClearAccessCode'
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

export const ClearAccessCode: React.FC<{
  userId: string | number
  userName: string
}> = (props) => {
  const { userId, userName } = props
  const handleSubmit = useSubmitClearAccessCode(userId, userName)

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Clear access code</DropdownMenuItem>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Are you sure you want to clear {userName} access code?
          </AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently clear the {userName} access codes.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleSubmit}>Reset</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
