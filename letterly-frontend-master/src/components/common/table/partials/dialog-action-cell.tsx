import { Button } from 'components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from 'components/ui/dialog'
import { ArrowRight } from 'lucide-react'
import React, { PropsWithChildren, useState } from 'react'
import { cn } from 'utils/cn'

interface DialogActionCellProps {
  header: string
}

export const DialogActionCell: React.FC<PropsWithChildren & DialogActionCellProps> = (props) => {
  const { children, header } = props
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          title="Action"
          className="p-1 h-8 w-8 bg-white border-2 border-secondary rounded-full hover:bg-white transition-colors"
        >
          <ArrowRight className="text-secondary" />
        </Button>
      </DialogTrigger>
      <DialogContent className={cn('max-h-[90vh] overflow-y-auto')}>
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{header}</DialogTitle>
          <DialogDescription className="sr-only">Dialog for {header}</DialogDescription>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  )
}
