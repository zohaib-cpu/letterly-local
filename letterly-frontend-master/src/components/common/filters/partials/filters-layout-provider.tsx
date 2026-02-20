import React, { createContext, useContext, useState, ReactNode } from 'react'

interface FiltersRefactorContextState {
  isFiltersOpen: boolean
  toggleFilters: () => void
  closeFilters: () => void
  isCalendarOpen: boolean
  toggleCalendar: () => void
  closeCalendar: () => void
}

const FiltersRefactorLayoutContext = createContext<FiltersRefactorContextState | undefined>(
  undefined
)

export const useFiltersRefactorLayout = () => {
  const context = useContext(FiltersRefactorLayoutContext)
  if (!context) {
    throw new Error('useFilters must be used within FiltersWrapper')
  }
  return context
}

interface FiltersLayoutProps {
  children: ReactNode
  className?: string
}

export function FiltersLayoutProvider({ children, className = '' }: FiltersLayoutProps) {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)
  const [isCalendarOpen, setIsCalendarOpen] = useState(false)

  const toggleFilters = () => setIsFiltersOpen((prev) => !prev)
  const closeFilters = () => setIsFiltersOpen(false)
  const toggleCalendar = () => setIsCalendarOpen((prev) => !prev)
  const closeCalendar = () => setIsCalendarOpen(false)

  return (
    <FiltersRefactorLayoutContext.Provider
      value={{
        isFiltersOpen,
        toggleFilters,
        closeFilters,
        isCalendarOpen,
        toggleCalendar,
        closeCalendar
      }}
    >
      <div className={className}>{children}</div>
    </FiltersRefactorLayoutContext.Provider>
  )
}
