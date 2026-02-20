import {
  FILTERS_DATA,
  FILTERS_DEFINITION
} from '@/components/pages/admin/admin-organization-lessons/consts'
import { DialogLessonCreate } from '@/components/common/admin-lesson-dialog/dialog-lesson-create'
import React from 'react'
import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { FiltersContextValue } from '@/context/filters/types'

export const FiltersLessonsHeader: React.FC<FiltersContextValue> = (props) => {
  return (
    <FiltersHeader
      filtersDefinition={FILTERS_DEFINITION}
      filtersData={FILTERS_DATA}
      header={'Lessons'}
      headerComponent={<DialogLessonCreate />}
      searchPlaceholder="Search lessons..."
      {...props}
    />
  )
}
