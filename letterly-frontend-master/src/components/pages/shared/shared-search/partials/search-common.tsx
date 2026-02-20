import React from 'react'
import Tabs from '../../../../common/tabs/tabs'
import { ResultList } from './result-list'
import { SearchResultText } from './search-result-text'
import { useSearchParams } from 'next/navigation'
import { URL_PARAMS } from '../../../../../data/url-params'
import { useFilters } from '../../../../../services/query/useFilters'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { ViewLoadingSearchResults } from '../../../../common/view-loading/view-loading-search-results'
import { ViewError } from '../../../../common/view-error/view-error'
import { ViewLoadingTabs } from '../../../../common/view-loading/view-loading-tabs'

export const SearchCommon: React.FC = () => {
  const { organization } = useOrganization()
  const { data, isError, isPending, error } = useFilters([
    {
      organization
    }
  ])
  const searchParams = useSearchParams()
  const query = searchParams.get(URL_PARAMS.QUERY)

  if (isPending) {
    return (
      <React.Fragment>
        <ViewLoadingTabs />
        <ViewLoadingSearchResults count={5} />
      </React.Fragment>
    )
  }

  if (isError) {
    return <ViewError error={error} />
  }

  if (!query) {
    return <p className="text-center p-4 text-gray-500">Enter search query to see results</p>
  }

  const defaultTab = {
    label: 'All results',
    id: 'all-results',
    content: <ResultList />
  }

  const tabsData = data?.globalSearch
    ? [
        defaultTab,
        ...data.globalSearch.map((item) => ({
          label: item.display,
          id: `result-${String(item.id)}`,
          content: <ResultList globalSearch={item.id} />
        }))
      ]
    : [defaultTab]

  return (
    <>
      <SearchResultText />
      <Tabs className="mt-4" tabs={tabsData} variant="arrows" />
    </>
  )
}
