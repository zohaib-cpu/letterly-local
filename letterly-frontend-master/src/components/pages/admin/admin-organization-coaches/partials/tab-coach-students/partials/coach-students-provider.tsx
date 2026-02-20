'use client'

import React, { createContext, useContext, useMemo } from 'react'
import { Option } from '@/components/common/form/components/form-select'
import { useCoachState } from './hooks/use-coach-state'

export interface CoachStudentsContextProps<T = number> {
  selectedCoach: Option<T> | undefined
  initialCoachId: string | undefined
  handleCoachSelect: (coach: Option<T> | undefined) => void
  clearCoach: () => void
  setSelectedCoach: React.Dispatch<React.SetStateAction<Option<T> | undefined>>
  syncCoachWithOptions: (options: Option<T>[]) => void
}

interface CoachStudentsProviderProps {
  children: React.ReactNode
}

const CoachStudentsContext = createContext<CoachStudentsContextProps>({
  selectedCoach: undefined,
  initialCoachId: undefined,
  handleCoachSelect: () => {},
  clearCoach: () => {},
  setSelectedCoach: () => {},
  syncCoachWithOptions: () => {}
})

const CoachStudentsProvider: React.FC<CoachStudentsProviderProps> = ({ children }) => {
  const {
    selectedCoach,
    initialCoachId,
    handleCoachSelect,
    clearCoach,
    setSelectedCoach,
    syncCoachWithOptions
  } = useCoachState()

  const contextValue = useMemo(
    () => ({
      selectedCoach,
      initialCoachId,
      handleCoachSelect,
      clearCoach,
      setSelectedCoach,
      syncCoachWithOptions
    }),
    [
      selectedCoach,
      initialCoachId,
      handleCoachSelect,
      clearCoach,
      setSelectedCoach,
      syncCoachWithOptions
    ]
  )

  return (
    <CoachStudentsContext.Provider value={contextValue}>{children}</CoachStudentsContext.Provider>
  )
}

const useCoachStudentsContext = () => {
  const context = useContext(CoachStudentsContext)

  if (context === undefined) {
    throw new Error('useCoachStudentsContext must be used within a CoachStudentsProvider')
  }

  return context
}

export { CoachStudentsContext, CoachStudentsProvider, useCoachStudentsContext }
