import { AnimatePresence, motion } from 'framer-motion'
import { useFiltersRefactorLayout } from './filters-layout-provider'
import React from 'react'

export const FiltersCalendarContent: React.FC<{ calendarContent: React.ReactNode }> = (props) => {
  const { calendarContent } = props
  const { isCalendarOpen } = useFiltersRefactorLayout()

  return (
    <AnimatePresence>
      {isCalendarOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          {calendarContent}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
