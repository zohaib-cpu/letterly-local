'use client'

import { uniqueId } from 'docx'
import { LucideCheck, LucideInfo, LucideX } from 'lucide-react'
import React, { createContext, ReactNode, useContext } from 'react'
import { ExternalToast, toast, ToastT } from 'sonner'

type AddToastFunction = {
  (message: string | React.ReactNode, options?: ExternalToast, toastType?: ToastT['type']): void
}

interface ToastsContextType {
  addToast: AddToastFunction
  addSuccessToast: AddToastFunction
  addInfoToast: AddToastFunction
  addErrorToast: AddToastFunction
}

const ToastsContext = createContext<ToastsContextType | null>(null)

export const ToastsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const getDefaultToastOptions = (): ToastT => ({
    id: uniqueId(),
    position: 'top-right',
    duration: 5000,
    closeButton: true
  })

  const addToast: AddToastFunction = (message, options, toastType) => {
    const toastOptions: ToastT = {
      ...getDefaultToastOptions(),
      type: toastType
    }
    toast(message, { ...toastOptions, ...options })
  }

  const addSuccessToast: AddToastFunction = (message, options) => {
    addToast(message, { ...options, icon: <LucideCheck /> }, 'success')
  }

  const addInfoToast: AddToastFunction = (message, options) => {
    addToast(message, { ...options, icon: <LucideInfo /> }, 'info')
  }

  const addErrorToast: AddToastFunction = (message, options) => {
    addToast(message, { ...options, icon: <LucideX /> }, 'error')
  }

  const value: ToastsContextType = {
    addToast,
    addSuccessToast,
    addInfoToast,
    addErrorToast
  }

  return <ToastsContext.Provider value={value}>{children}</ToastsContext.Provider>
}

export const useToasts = () => {
  const context = useContext(ToastsContext)
  if (!context) {
    throw new Error('useToasts must be used within a ToastsProvider')
  }
  return context
}
