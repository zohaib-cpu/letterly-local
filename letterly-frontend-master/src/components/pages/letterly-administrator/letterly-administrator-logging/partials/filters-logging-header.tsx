import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import React from 'react'
import { FiltersContextValue } from '@/context/filters/types'
import { FILTERS_DEFINITION } from '@/components/pages/letterly-administrator/letterly-administrator-logging/consts'
import { BtnDownloadLogs } from '@/components/pages/letterly-administrator/letterly-administrator-logging/partials/btn-download-logs'

export const FiltersLoggingHeader: React.FC<FiltersContextValue> = (props) => {
  return (
    <FiltersHeader
      filtersDefinition={FILTERS_DEFINITION}
      filtersData={{}}
      header={'Logging'}
      headerComponent={<BtnDownloadLogs {...props} />}
      isSearchVisible={false}
      {...props}
    />
  )
}
