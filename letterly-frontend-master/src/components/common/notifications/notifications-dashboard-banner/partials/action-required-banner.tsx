import { LucideIcon, X } from 'lucide-react'
import React from 'react'

interface ActionRequiredBannerProps {
  icon: LucideIcon
  title?: string
  content: React.ReactNode
  onDismiss?: () => void
}

export const ActionRequiredBanner: React.FC<ActionRequiredBannerProps> = (props) => {
  const { icon: Icon, content, onDismiss, title } = props

  return (
    <div className="flex items-center p-4 bg-gradient-main rounded-lg gap-2 mb-4">
      <div className="h-10 w-10 bg-primary  rounded-md flex justify-center items-center mr-4">
        <Icon size={24} className="text-white" />
      </div>
      <div className="flex flex-col">
        {title && <div className="text-white font-bold">{title}</div>}
        <div className="text-white">{content}</div>
      </div>
      {onDismiss && (
        <button onClick={onDismiss} className="text-white hover:text-blue-100">
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  )
}
