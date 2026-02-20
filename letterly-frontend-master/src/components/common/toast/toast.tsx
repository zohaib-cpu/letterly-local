import React from 'react'
import { Toaster } from 'sonner'

export const Toast: React.FC = () => {
  return (
    <Toaster
      visibleToasts={1}
      toastOptions={{
        unstyled: false,
        classNames: {
          toast: 'toast-wrapper',
          title: 'toast-title',
          description: 'toast-description',
          actionButton: 'toast-action-button',
          closeButton: 'toast-close-button',
          cancelButton: 'toast-cancel-button',
          error: 'toast-error',
          info: 'toast-info',
          success: 'toast-success',
          warning: 'toast-warning',
          loader: 'toast-loader'
        }
      }}
    />
  )
}
