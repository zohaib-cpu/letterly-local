import { createContext, PropsWithChildren, useContext, useState } from 'react'

interface CoursesContextType {
  selectedProgram: number[] | null
  updateSelectedProgram: (program: number[] | null) => void
}

const CoursesContext = createContext<CoursesContextType | undefined>(undefined)

interface CoursesProviderProps extends PropsWithChildren {}

const CoursesProvider = ({ children }: CoursesProviderProps) => {
  const [selectedProgram, setSelectedProgram] = useState<number[] | null>(null)

  const updateSelectedProgram = (program: number[] | null) => {
    setSelectedProgram(program)
  }

  const contextValue: CoursesContextType = {
    selectedProgram,
    updateSelectedProgram
  }

  return <CoursesContext.Provider value={contextValue}>{children}</CoursesContext.Provider>
}

const useCoursesContext = () => {
  const context = useContext(CoursesContext)

  if (context === undefined) {
    throw new Error('useCoursesContext must be used within a CoursesProvider')
  }

  return context
}

export { CoursesContext, CoursesProvider, useCoursesContext }
