import { BaseFilterProps } from '@/components/common/filters/types'
import React from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { ViewError } from '@/components/common/view-error/view-error'

export const CheckboxFilter: React.FC<BaseFilterProps> = ({
  filter,
  filtersData,
  pendingFilters,
  setPendingFilters,
  className
}) => {
  const handleSelectChange = (option: any, checked: boolean) => {
    setPendingFilters((prev) => {
      const currentOptions = prev[filter.id] || []
      const optionIds = Array.isArray(option.id) ? option.id.map(String) : [String(option.id)]

      let newOptions
      if (checked) {
        const uniqueSet = new Set([...currentOptions, ...optionIds])
        newOptions = Array.from(uniqueSet)
      } else {
        newOptions = currentOptions.filter((id: string) => !optionIds.includes(id))
      }

      return {
        ...prev,
        [filter.id]: newOptions.length > 0 ? newOptions : undefined
      }
    })
  }

  const handleSelectAll = (checked: boolean) => {
    setPendingFilters((prev) => {
      if (checked) {
        const uniqueSet = new Set(
          filtersData[filter.id]?.data.flatMap((option: any) =>
            Array.isArray(option.id) ? option.id.map(String) : [String(option.id)]
          ) || []
        )
        return { ...prev, [filter.id]: Array.from(uniqueSet) }
      } else {
        const newFilters = { ...prev }
        delete newFilters[filter.id]
        return newFilters
      }
    })
  }

  const options = filtersData[filter.id] || []
  const selectedOptions = pendingFilters[filter.id] || []

  if (options.isPending) {
    return <ViewLoadingSelect />
  }

  if (options.isError) {
    return <ViewError error={options.error} />
  }

  const allPossibleIds = options.data.flatMap((option: any) =>
    Array.isArray(option.id) ? option.id.map(String) : [String(option.id)]
  )

  const allSelected =
    allPossibleIds.length > 0 && allPossibleIds.every((id: string) => selectedOptions.includes(id))

  return (
    <div className={className}>
      <Label className="text-sm font-semibold">{filter.label}</Label>
      <div className="space-y-4 ml-1">
        <div className="flex items-center space-x-3">
          <Checkbox
            id={`${filter.id}-select-all`}
            checked={allSelected}
            onCheckedChange={(checked) => handleSelectAll(checked as boolean)}
          />
          <label htmlFor={`${filter.id}-select-all`} className="text-sm font-medium">
            Select All
          </label>
        </div>
        {options.data.map((option: any) => {
          const optionId = Array.isArray(option.id) ? option.id.join('-') : option.id
          const isChecked = Array.isArray(option.id)
            ? option.id.every((id: any) => selectedOptions.includes(String(id)))
            : selectedOptions.includes(String(option.id))

          return (
            <div key={`${filter.id}-${optionId}`} className="flex items-center space-x-3">
              <Checkbox
                id={`${filter.id}-${optionId}`}
                checked={isChecked}
                onCheckedChange={(checked) => handleSelectChange(option, checked as boolean)}
              />
              <label htmlFor={`${filter.id}-${optionId}`} className="text-sm">
                {option.display ?? option.label}
              </label>
            </div>
          )
        })}
      </div>
    </div>
  )
}
