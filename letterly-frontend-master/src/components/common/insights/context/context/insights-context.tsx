import { createContext, PropsWithChildren, useContext, useState } from 'react'
import { DateRange, InsightsDataPeriod } from '../../types'
import { getCurrentWeek, getThisWeekRange } from '../../utils/utils'

interface InsightsContextType {
  insightsClasses: number[]
  currentWeek: number
  updateInsightsClasses: (classes: number[]) => void
  insightsDataPeriod: InsightsDataPeriod
  updateInsightsDataPeriod: (period: DateRange) => void
  insightsStudents?: number[]
  updateInsightsStudents?: (students: number[]) => void
}

const InsightsContext = createContext<InsightsContextType | undefined>(undefined)

interface InsightsContextProviderProps extends PropsWithChildren {
  withStudents?: boolean
}

const InsightsContextProvider = ({ children, withStudents }: InsightsContextProviderProps) => {
  const [insightsClasses, setInsightsClasses] = useState<number[]>([])
  const [insightsStudents, setInsightsStudents] = useState<number[]>([])

  const thisWeekRange = getThisWeekRange()
  const currentWeek = getCurrentWeek()

  const [insightsDataPeriod, setInsightsDataPeriod] = useState({
    startDate: thisWeekRange.startDate ? new Date(thisWeekRange.startDate) : undefined,
    endDate: thisWeekRange.endDate ? new Date(thisWeekRange.endDate) : undefined
  })

  const updateInsightsClasses = (type: number[]) => {
    setInsightsClasses(type)
  }

  const updateInsightsStudents = (students: number[]) => {
    setInsightsStudents(students)
  }

  const updateInsightsDataPeriod = (period: DateRange) => {
    setInsightsDataPeriod({
      startDate: period.startDate ? new Date(period.startDate) : undefined,
      endDate: period.endDate ? new Date(period.endDate) : undefined
    })
  }

  const contextValue: InsightsContextType = {
    insightsClasses,
    updateInsightsClasses,
    insightsDataPeriod,
    updateInsightsDataPeriod,
    currentWeek
  }

  if (withStudents) {
    contextValue.insightsStudents = insightsStudents
    contextValue.updateInsightsStudents = updateInsightsStudents
  }

  return <InsightsContext.Provider value={contextValue}>{children}</InsightsContext.Provider>
}

const useInsightsContext = () => {
  const context = useContext(InsightsContext)

  if (context === undefined) {
    throw new Error('useInsightsContext must be used within a InsightsContextProvider')
  }

  return context
}

export { InsightsContext, InsightsContextProvider, useInsightsContext }
