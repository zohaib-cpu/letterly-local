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
import { useRemoveOrganization } from '../hooks/useRemoveOrganization'
import { Button } from '@/components/ui/button'
import { Trash2 } from 'lucide-react'

interface RemoveOrganizationProps {
  id: number
  name: string
  variant?: 'menuItem' | 'button'
}

export const RemoveOrganization: React.FC<RemoveOrganizationProps> = ({
  id,
  name,
  variant = 'menuItem'
}) => {
  const { removeOrganization } = useRemoveOrganization()

  const handleDelete = () => {
    removeOrganization([String(id), name])
  }

  const triggerContent = {
    menuItem: (
      <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="cursor-pointer">
        Delete
      </DropdownMenuItem>
    ),
    button: (
      <Button type="button" variant="icon" className="mr-auto pl-0 gap-2">
        <Trash2 /> Delete Organization
      </Button>
    )
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>{triggerContent[variant]}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure you want to delete this organization?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the organization &apos;
            {name}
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
