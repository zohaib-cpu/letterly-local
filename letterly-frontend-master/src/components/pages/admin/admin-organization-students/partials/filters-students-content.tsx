import { AnimatePresence, motion } from 'framer-motion'
import { useFiltersRefactorLayout } from '@/components/common/filters/partials/filters-layout-provider'
import { FiltersStudentsPanel } from './filters-students-panel'
import { FiltersContentProps } from '@/components/common/filters/types'
import React from 'react'

export const FiltersStudentsContent: React.FC<FiltersContentProps> = (props) => {
  const { isFiltersOpen, closeFilters } = useFiltersRefactorLayout()

  return (
    <AnimatePresence>
      {isFiltersOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <FiltersStudentsPanel onClose={closeFilters} {...props} />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
