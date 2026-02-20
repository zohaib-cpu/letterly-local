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
import { usePromoCodeDeletion } from './hooks/usePromoCodeDeletion'
import { Button } from '@/components/ui/button'
import { Trash2 } from 'lucide-react'
import { useOrganization } from '@/hooks/useOrganization'

interface DeletePromoCodeDialogProps {
  id: number
  promoCode: string
  variant?: 'menuItem' | 'button'
  onClose?: () => void
}

export const DeletePromoCodeDialog: React.FC<DeletePromoCodeDialogProps> = ({
  id,
  promoCode,
  variant = 'menuItem',
  onClose
}) => {
  const { organization } = useOrganization()
  const { removePromoCode } = usePromoCodeDeletion({ onClose })

  const handleDelete = () => {
    removePromoCode([id, organization])
  }

  const triggerContent = {
    menuItem: <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Delete</DropdownMenuItem>,
    button: (
      <Button type="button" variant="icon" className="mr-auto pl-0 gap-2">
        <Trash2 /> Delete Promo Code
      </Button>
    )
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>{triggerContent[variant]}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure you want to delete this promo code?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the promo code &apos;
            {promoCode}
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
