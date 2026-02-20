import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { CircleCheck } from 'lucide-react'
import React, { ReactNode } from 'react'

interface AlertBoxProps {
  title: string
  description?: ReactNode
  className?: string
}

export const AlertBox: React.FC<AlertBoxProps> = ({ title, description, className }) => {
  return (
    <Alert className={`${className} flex items-start`} variant="destructive">
      <div className="bg-[--primary] inline-flex p-2.5 rounded-lg text-white">
        <CircleCheck className="h-6 w-6 " />
      </div>
      <div className="ml-4">
        <AlertTitle className="font-bold">{title}</AlertTitle>
        <AlertDescription>{description}</AlertDescription>
      </div>
    </Alert>
  )
}
