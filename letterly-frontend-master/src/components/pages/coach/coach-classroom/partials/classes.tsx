import ClassGuideBox from '@/components/pages/coach/coach-classroom/partials/class-guide-box'
import Pagination from '@/components/common/pagination/pagination'
import React from 'react'
import { useOrganization } from '@/hooks/useOrganization'
import { useCoachClasses } from '@/services/query/useCoachClasses'
import { ViewLoadingClasses } from '@/components/common/view-loading/view-loading-classes'
import { ViewError } from '@/components/common/view-error/view-error'
import { FiltersContextValue } from '@/context/filters/types'

export const Classes: React.FC<FiltersContextValue> = (props) => {
  const { filterValues, page, take, search, setPage } = props
  const { organization } = useOrganization()

  const { data, isPending, isError, error } = useCoachClasses([
    organization,
    {
      ...filterValues,
      page,
      take,
      search
    }
  ])

  if (isPending) {
    return <ViewLoadingClasses itemsCount={take} />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-4">
        {data.rawData.map((classItem) => (
          <ClassGuideBox key={classItem.id} {...classItem} />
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
