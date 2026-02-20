import { BaseFilterProps } from '@/components/common/filters/types'
import React from 'react'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/common/form/components/form-select'

export const BooleanFilter: React.FC<BaseFilterProps> = ({
  filter,
  filtersData,
  pendingFilters,
  setPendingFilters,
  className
}) => {
  const handleBooleanChange = (value: boolean) => {
    setPendingFilters((prev) => ({
      ...prev,
      [filter.id]: value
    }))
  }

  const options = filtersData[filter.id] || []
  const currentValue = pendingFilters[filter.id]

  return (
    <div className={className}>
      <Label className="text-sm font-semibold">{filter.label}</Label>
      <Select
        className="w-full justify-between"
        value={options.data.find((opt: { value: any }) => opt.value === currentValue)}
        onChange={(option) => handleBooleanChange(option.value as unknown as boolean)}
        options={options.data}
        isSearchVisible={false}
        placeholder={`${filter.placeholder ?? 'Select value'} `}
      />
    </div>
  )
}
