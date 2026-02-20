import { BaseFilterProps } from '@/components/common/filters/types'
import React from 'react'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/common/form/components/form-select'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { ViewError } from '@/components/common/view-error/view-error'

export const SelectFilter: React.FC<BaseFilterProps> = ({
  filter,
  filtersData,
  pendingFilters,
  setPendingFilters,
  className
}) => {
  const handleSelectChange = (value: string) => {
    setPendingFilters((prev) => ({
      ...prev,
      [filter.id]: value
    }))
  }

  const options = filtersData[filter.id] || []
  const currentValue = pendingFilters[filter.id]

  if (options.isPending) {
    return <ViewLoadingSelect label />
  }

  if (options.isError) {
    return <ViewError error={options.error} />
  }

  return (
    <div className={className}>
      <Label className="text-sm font-semibold">{filter.label}</Label>
      <Select
        className="w-full justify-between"
        value={options.data.find((opt: { value: any }) => opt.value === currentValue)}
        onChange={(option) => handleSelectChange(option.value as unknown as string)}
        options={options.data}
        searchQuery={false}
        placeholder={`${filter.placeholder ?? 'Select value'} `}
      />
    </div>
  )
}
