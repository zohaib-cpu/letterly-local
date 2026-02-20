import React from 'react'
import { DialogKnowledgePointClassificationCreate } from './dialog-knowledge-point-classifications/dialog-knowledge-point-classification-create'
import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { FiltersContextValue } from '@/context/filters/types'

export const FiltersClassificationHeader: React.FC<FiltersContextValue> = (props) => {
  return (
    <FiltersHeader
      filtersDefinition={[]}
      filtersData={{}}
      isFiltersVisible={false}
      headerComponent={<DialogKnowledgePointClassificationCreate />}
      searchPlaceholder="Search classifications..."
      {...props}
    />
  )
}
