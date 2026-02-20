'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react'

interface DebugContextType {
  isDebugVisible: boolean
  toggleDebug: () => void
}

const DebugContext = createContext<DebugContextType | undefined>(undefined)

export const useDebugContext = (): DebugContextType => {
  const context = useContext(DebugContext)
  if (!context) {
    throw new Error('useDebugContext must be used within a DebugProvider')
  }
  return context
}

interface DebugProviderProps {
  children: ReactNode
}

export const DebugProvider: React.FC<DebugProviderProps> = ({ children }) => {
  const [isDebugVisible, setIsDebugVisible] = useState<boolean>(false)

  const toggleDebug = () => {
    setIsDebugVisible((prev) => !prev)
  }

  return (
    <DebugContext.Provider value={{ isDebugVisible, toggleDebug }}>
      {children}
    </DebugContext.Provider>
  )
}
