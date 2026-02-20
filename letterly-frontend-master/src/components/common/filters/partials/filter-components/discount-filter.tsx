import { BaseFilterProps } from '@/components/common/filters/types'
import React, { useState } from 'react'
import { Label } from '@/components/ui/label'
import { InputText } from '@/components/common/form/components/form-text'
import { Select } from '@/components/common/form/components/form-select'

export const DiscountFilter: React.FC<BaseFilterProps> = ({
  filter,
  pendingFilters,
  setPendingFilters,
  className
}) => {
  const [discountType, setDiscountType] = useState<'dollar' | 'percentage'>('dollar')

  const currentFromKey = discountType === 'dollar' ? 'discountValueFrom' : 'discountPercentageFrom'
  const currentToKey = discountType === 'dollar' ? 'discountValueTo' : 'discountPercentageTo'

  const typeOptions = [
    { label: 'Dollar ($)', value: 'dollar' as const, id: 'dollar' as const },
    { label: 'Percentage (%)', value: 'percentage' as const, id: 'percentage' as const }
  ]

  const handleFromChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value === '' ? undefined : Number(e.target.value)

    setPendingFilters((prev) => {
      const newFilters = { ...prev }

      if (discountType === 'dollar') {
        delete newFilters.discountPercentageFrom
        delete newFilters.discountPercentageTo
      } else {
        delete newFilters.discountValueFrom
        delete newFilters.discountValueTo
      }

      if (value !== undefined && value !== null) {
        newFilters[currentFromKey] = value
      } else {
        delete newFilters[currentFromKey]
      }

      return newFilters
    })
  }

  const handleToChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value === '' ? undefined : Number(e.target.value)

    setPendingFilters((prev) => {
      const newFilters = { ...prev }

      if (discountType === 'dollar') {
        delete newFilters.discountPercentageFrom
        delete newFilters.discountPercentageTo
      } else {
        delete newFilters.discountValueFrom
        delete newFilters.discountValueTo
      }

      if (value !== undefined && value !== null) {
        newFilters[currentToKey] = value
      } else {
        delete newFilters[currentToKey]
      }

      return newFilters
    })
  }

  const handleTypeChange = (option: { value: 'dollar' | 'percentage' }) => {
    setDiscountType(option.value)

    setPendingFilters((prev) => {
      const newFilters = { ...prev }
      delete newFilters.discountValueFrom
      delete newFilters.discountValueTo
      delete newFilters.discountPercentageFrom
      delete newFilters.discountPercentageTo
      return newFilters
    })
  }

  return (
    <div className={className}>
      <Label className="text-sm font-semibold">{filter.label}</Label>

      <Select
        className="w-full justify-between"
        value={typeOptions.find((opt) => opt.value === discountType)}
        onChange={handleTypeChange}
        options={typeOptions}
        isSearchVisible={false}
        placeholder="Select discount type"
      />

      <div className="flex items-center gap-2 mt-2">
        <div className="flex-1">
          <InputText
            type="number"
            placeholder="From"
            value={pendingFilters[currentFromKey] ?? ''}
            onChange={handleFromChange}
            className="w-full px-4 py-2 text-xs placeholder:text-xs h-10"
            min="0"
            step={discountType === 'percentage' ? '1' : '0.01'}
          />
        </div>
        <span className="text-sm text-gray-500">—</span>
        <div className="flex-1">
          <InputText
            type="number"
            placeholder="To"
            value={pendingFilters[currentToKey] ?? ''}
            onChange={handleToChange}
            className="w-full px-4 py-2 text-xs placeholder:text-xs h-10"
            min="0"
            step={discountType === 'percentage' ? '1' : '0.01'}
            max={discountType === 'percentage' ? '100' : undefined}
          />
        </div>
      </div>
    </div>
  )
}
