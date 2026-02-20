import { useSearchParams } from 'next/navigation'
import React from 'react'
import { URL_PARAMS } from '../../../../../data/url-params'
import { useFiltersContext } from '../../../../../context/filters/filters-provider'

export const SearchResultText: React.FC = () => {
  const { totalRecords } = useFiltersContext()
  const searchParams = useSearchParams()
  const query = searchParams.get(URL_PARAMS.QUERY)

  return (
    <>
      <h1 className="font-medium mb-3">Search</h1>
      {query && (
        <p className="text-2xl mb-6 text-gray-900">
          There are <span className="text-primary">{totalRecords || 0}</span> results for:{' '}
          <span className="text-primary">{query}</span>
        </p>
      )}
    </>
  )
}
