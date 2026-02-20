import React, { useEffect, useMemo } from 'react'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { ViewError } from '@/components/common/view-error/view-error'
import { useOrganization } from '@/hooks/useOrganization'
import { Select, Option } from '@/components/common/form/components/form-select'
import { useInfiniteClasses } from '@/services/infiniteQuery/useInfiniteClasses'
import { useUrlState } from '@/hooks/useUrlState'
import { URL_PARAMS } from '@/data/url-params'
import { useRouter } from 'next/navigation'
import { Routes } from '@/data/routes'
import { slugify } from '@/utils/slugify'
import { useScope } from '@/hooks/useScope'
import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'

interface SelectClassProps {
  prefillClass?: {
    id: number
    className: string
  }
}

export const SelectClass: React.FC<SelectClassProps> = ({ prefillClass }) => {
  const router = useRouter()
  const { currentScope } = useScope()
  const { organization } = useOrganization()

  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteClasses([
      organization,
      {
        take: 10,
        ...searchParams
      },
      {}
    ])

  const [selectedClassId, setSelectedClassId] = useUrlState<number>({
    param: URL_PARAMS.CLASS_ID
  })

  useEffect(() => {
    if (data && isInitialLoad) {
      setIsInitialLoad(false)
    }
  }, [data, isInitialLoad, setIsInitialLoad])

  const allClasses = useMemo(() => {
    if (!data?.pages) return []
    const classes = data.pages.flatMap((page) => page.classesSelectOptions)

    // Add prefill class if provided and not already in the list
    if (prefillClass) {
      const exists = classes.some((c) => c.id === prefillClass.id)
      if (!exists) {
        return [
          {
            id: prefillClass.id,
            value: prefillClass.id,
            label: prefillClass.className
          },
          ...classes
        ]
      }
    }

    return classes
  }, [data?.pages, prefillClass])

  const currentSelectedClass = useMemo(() => {
    if (!selectedClassId) return undefined
    return allClasses.find((classOption) => classOption.id === Number(selectedClassId))
  }, [allClasses, selectedClassId])

  if (isError) return <ViewError error={error} />
  if (isInitialLoad && isLoading) return <ViewLoadingSelect className="w-[180px]" />

  const handleClassIdChange = (classSelectOption: Option) => {
    setSelectedClassId(classSelectOption ? classSelectOption.id : undefined)

    if (classSelectOption) {
      router.push(
        `${currentScope}/${Routes.ADMIN_CLASSES}/${slugify(classSelectOption.label)}?${URL_PARAMS.CLASS_ID}=${String(
          classSelectOption.id
        )}`
      )
    }
  }

  return (
    <Select
      showClearButton={false}
      onChange={handleClassIdChange}
      value={currentSelectedClass}
      options={allClasses}
      onLoadMore={fetchNextPage}
      hasMore={hasNextPage}
      isLoading={!isInitialLoad && isFetching}
      infiniteScroll
      searchQuery
      onSearch={handleSearch}
      className="w-[180px]"
    />
  )
}
