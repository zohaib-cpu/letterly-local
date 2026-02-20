import { useOrganization } from '@/hooks/useOrganization'
import { useClasses } from '@/services/query/useClasses'
import { ViewError } from '@/components/common/view-error/view-error'
import React from 'react'
import { ViewLoadingClasses } from '@/components/common/view-loading/view-loading-classes'
import { ClassDto } from '@/services/LetterlyApi'
import { ClassBox } from '@/components/pages/admin/admin-organization-classes/partials/class-box'
import Pagination from '@/components/common/pagination/pagination'
import { FiltersContextValue } from '@/context/filters/types'

export const Classes: React.FC<FiltersContextValue> = (props) => {
  const { filterValues, search, page, setPage } = props
  const { organization } = useOrganization()

  const { data, isPending, isError, error } = useClasses([
    organization,
    {
      ...filterValues,
      search,
      page,
      take: 12
    }
  ])

  if (isPending) {
    return <ViewLoadingClasses itemsCount={12} />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-4">
        {data.rawData.data.map((classItem: ClassDto) => (
          <ClassBox key={classItem.id} {...classItem} />
        ))}
      </div>
      <Pagination
        currentPage={page}
        totalPages={data.totalPages}
        pageSize={12}
        totalRecords={data.totalRecords}
        onPageChange={(page) => setPage(page)}
      />
    </>
  )
}
