import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import React from 'react'
import { useResetUserPassword } from './hooks/useResetUserPassword'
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

export const ResetUserPassword: React.FC<{
  userId: string | number
  userName: string
}> = (props) => {
  const { userId, userName } = props
  const handleSubmit = useResetUserPassword(userId, userName)

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Reset password</DropdownMenuItem>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure you want to reset {userName} password?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently reset the {userName} password.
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
