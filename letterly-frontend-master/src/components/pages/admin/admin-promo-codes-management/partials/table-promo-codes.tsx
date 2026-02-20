'use client'

import React, { useMemo, useState } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { columns } from './columns'
import { useOrganization } from '@/hooks/useOrganization'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { ViewError } from '@/components/common/view-error/view-error'
import Table from '@/components/common/table/table'
import { useAdminPromoCodes } from '@/services/query/useAdminPromoCodes'
import { useFiltersContext } from '@/context/filters/filters-provider'

export const TablePromoCodes: React.FC = () => {
  const { search, page, take, setPage, filterValues } = useFiltersContext()
  const { organization } = useOrganization()

  const [sortOrder] = useState<'ASC' | 'DESC'>('DESC')
  const apiFilters = useMemo(() => {
    if (!filterValues) return {}

    const filters: Record<string, any> = {}

    if (filterValues.promoCode) {
      filters.promoCode = filterValues.promoCode
    }

    if (
      filterValues.course &&
      Array.isArray(filterValues.course) &&
      filterValues.course.length > 0
    ) {
      filters.courseId = filterValues.course.map((id: any) => parseInt(String(id), 10))
    } else if (filterValues.course && !Array.isArray(filterValues.course)) {
      filters.courseId = [parseInt(String(filterValues.course), 10)]
    }

    if (filterValues.active !== undefined && filterValues.active !== null) {
      filters.active = filterValues.active
    }

    if (filterValues.discountValueFrom !== undefined && filterValues.discountValueFrom !== null) {
      filters.discountValueFrom = Number(filterValues.discountValueFrom)
    }
    if (filterValues.discountValueTo !== undefined && filterValues.discountValueTo !== null) {
      filters.discountValueTo = Number(filterValues.discountValueTo)
    }

    if (
      filterValues.discountPercentageFrom !== undefined &&
      filterValues.discountPercentageFrom !== null
    ) {
      filters.discountPercentageFrom = Number(filterValues.discountPercentageFrom)
    }
    if (
      filterValues.discountPercentageTo !== undefined &&
      filterValues.discountPercentageTo !== null
    ) {
      filters.discountPercentageTo = Number(filterValues.discountPercentageTo)
    }

    if (filterValues.validStartDateFrom) {
      filters.validStartDateFrom = filterValues.validStartDateFrom
    }
    if (filterValues.validStartDateTo) {
      filters.validStartDateTo = filterValues.validStartDateTo
    }
    if (filterValues.validEndDateFrom) {
      filters.validEndDateFrom = filterValues.validEndDateFrom
    }
    if (filterValues.validEndDateTo) {
      filters.validEndDateTo = filterValues.validEndDateTo
    }
    if (filterValues.createdAtFrom) {
      filters.createdAtFrom = filterValues.createdAtFrom
    }
    if (filterValues.createdAtTo) {
      filters.createdAtTo = filterValues.createdAtTo
    }

    return filters
  }, [filterValues])

  const { data, error, isError, isPending } = useAdminPromoCodes([
    organization,
    {
      page: page,
      take: take,
      search: search,
      order: sortOrder,
      ...apiFilters
    }
  ])

  if (isPending) {
    return <ViewLoadingTable />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <Table
      pageSize={take}
      columns={columns as ColumnDef<unknown, unknown>[]}
      data={data.rawData.data as unknown[]}
      totalPages={data.totalPages}
      totalRecords={data.totalRecords}
      currentPage={page}
      onPageChange={(page) => setPage(page)}
    />
  )
}
