import { Label } from '@/components/ui/label'
import { InputText } from '@/components/common/form/components/form-text'
import { BaseFilterProps } from '@/components/common/filters/types'
import React from 'react'

export const TextFilter: React.FC<BaseFilterProps> = ({
  filter,
  pendingFilters,
  setPendingFilters,
  className
}) => {
  const handleTextChange = (value: string) => {
    setPendingFilters((prev) => ({
      ...prev,
      [filter.id]: value.trim() || undefined
    }))
  }

  return (
    <div className={className}>
      <Label className="text-sm font-semibold">{filter.label}</Label>
      <InputText
        placeholder={`${filter.placeholder ?? 'Search'}`}
        value={pendingFilters[filter.id] || ''}
        onChange={(e) => handleTextChange(e.target.value)}
        className="w-full px-4 py-2 text-xs placeholder:text-xs h-10"
      />
    </div>
  )
}
