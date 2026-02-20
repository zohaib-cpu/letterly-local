import { BaseFilterProps } from '@/components/common/filters/types'
import React, { useMemo } from 'react'
import { ViewError } from '@/components/common/view-error/view-error'
import { MultiSelect, Option } from '@/components/common/form/components/form-multi-select'
import { Label } from '@/components/ui/label'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'

export const MultiselectFilter: React.FC<BaseFilterProps> = ({
  filter,
  filtersData,
  pendingFilters,
  setPendingFilters,
  className
}) => {
  const options = filtersData[filter.id] || []

  const selectedOptions = useMemo(() => {
    const selectedOptionIds = pendingFilters[filter.id] || []
    if (!options.data) return []

    return options.data.filter((option: Option) => selectedOptionIds.includes(String(option.id)))
  }, [options.data, pendingFilters, filter.id])

  const handleChange = (newSelectedOptions: Option[]) => {
    setPendingFilters((prev) => {
      const newOptionIds = newSelectedOptions.map((option) => String(option.id))

      return {
        ...prev,
        [filter.id]: newOptionIds.length > 0 ? newOptionIds : undefined
      }
    })
  }

  if (options.isPending || (options.isInitialLoad && options.isLoading)) {
    return <ViewLoadingSelect label />
  }

  if (options.isError) {
    return <ViewError error={options.error} />
  }

  return (
    <div className={className}>
      <Label className="text-sm font-semibold">{filter.label}</Label>
      <MultiSelect
        placeholder={filter.placeholder ?? 'Select options...'}
        options={options.data || []}
        value={selectedOptions}
        className={filter.customClassName}
        listWrapperClassName="w-[var(--radix-popover-trigger-width)]"
        onSearch={options.handleSearch}
        onLoadMore={options.fetchNextPage}
        isLoading={!options.isInitialLoad && options.isFetching}
        hasMore={options.hasNextPage}
        infiniteScroll={true}
        searchQuery={true}
        onChange={handleChange}
      />
    </div>
  )
}
