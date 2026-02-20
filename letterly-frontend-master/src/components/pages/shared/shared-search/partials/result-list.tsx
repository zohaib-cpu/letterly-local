'use client'

import { useSearchParams } from 'next/navigation'
import { URL_PARAMS } from '../../../../../data/url-params'
import { ResultListItem } from './result-list-item'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { useSearch } from '../../../../../services/query/useSearch'
import { ViewError } from '../../../../common/view-error/view-error'
import { EnumDto, SearchResultDto } from '../../../../../services/LetterlyApi'
import { useFiltersContext } from '../../../../../context/filters/filters-provider'
import React, { useEffect } from 'react'
import Pagination from '../../../../common/pagination/pagination'
import { NotFound } from '../../../../common/not-found/NotFound'
import { ViewLoadingSearchResults } from '../../../../common/view-loading/view-loading-search-results'

interface ResultListProps {
  globalSearch?: EnumDto['id']
}

export const ResultList = ({ globalSearch }: ResultListProps) => {
  const { page, setPage, take, setTotalRecords } = useFiltersContext()
  const searchParams = useSearchParams()
  const query = searchParams.get(URL_PARAMS.QUERY)
  const { organization } = useOrganization()
  const { data, isPending, isError, error } = useSearch(
    [
      organization,
      {
        take: take,
        page: page,
        search: query || '',
        ...(globalSearch && { globalSearch })
      }
    ],
    {
      enabled: !!query
    }
  )

  useEffect(() => {
    if (data?.totalRecords !== undefined) {
      setTotalRecords(data.totalRecords)
    }
  }, [data?.totalRecords, setTotalRecords])

  if (query && isPending) {
    return <ViewLoadingSearchResults count={5} />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  if (!data?.rawData.data || data.rawData.data.length === 0) {
    return <NotFound className="min-h-fit" />
  }

  return (
    <>
      <div className="flex flex-col gap-2">
        {data.rawData.data.map((result: SearchResultDto) => (
          <ResultListItem
            query={query ?? ''}
            key={result.id}
            {...result}
            organization={organization}
          />
        ))}
      </div>
      <Pagination
        currentPage={page}
        totalPages={data.totalPages}
        pageSize={take}
        totalRecords={data.totalRecords}
        onPageChange={(page) => setPage(page)}
      />
    </>
  )
}
