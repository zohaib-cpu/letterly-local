import React, { useState, useCallback, useEffect, useMemo } from 'react'
import { Column } from '@tanstack/react-table'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import DateRangePicker from './date-range-picker'
import { InputText } from '@/components/common/form/components/form-text'
import { Select } from '@/components/common/form/components/form-select'
import { endOfDay, startOfDay } from 'date-fns'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { ChevronsUpDown } from 'lucide-react'

interface TableFiltersProps<T, TFiltersData> {
  columns: Column<T, unknown>[]
  filtersData: TFiltersData
  onFilterChange: (filters: Record<string, any>) => void
  onResetToDefault?: () => Promise<void>
  appliedFilters: Record<string, any>
  setShowFilters: React.Dispatch<React.SetStateAction<boolean>>
}

type FlexibleDateRange = {
  from?: Date | undefined
  to?: Date | undefined
}

export default function TableFilters<T, TFiltersData>({
  columns,
  onFilterChange,
  onResetToDefault,
  appliedFilters,
  filtersData,
  setShowFilters
}: TableFiltersProps<T, TFiltersData>) {
  const [dateRanges, setDateRanges] = useState<Record<string, FlexibleDateRange>>({})
  const [pendingFilters, setPendingFilters] = useState<Record<string, any>>(appliedFilters)

  useEffect(() => {
    const initialDateRanges: Record<string, FlexibleDateRange> = {}
    Object.entries(appliedFilters).forEach(([key, value]) => {
      if (key.endsWith('From') || key.endsWith('To')) {
        const columnId = key.replace(/From|To$/, '')
        if (!initialDateRanges[columnId]) {
          initialDateRanges[columnId] = {}
        }
        if (key.endsWith('From')) {
          initialDateRanges[columnId].from = new Date(value as string)
        } else {
          initialDateRanges[columnId].to = new Date(value as string)
        }
      }
    })
    setDateRanges(initialDateRanges)
  }, [appliedFilters])

  const handleApply = useCallback(() => {
    const formattedFilters = Object.entries(pendingFilters).reduce(
      (acc, [key, value]) => {
        acc[key] = value
        return acc
      },
      {} as Record<string, any>
    )

    setShowFilters(false)
    onFilterChange(formattedFilters)
  }, [onFilterChange, pendingFilters])

  const handleReset = useCallback(() => {
    setDateRanges({})
    setPendingFilters({})
    onResetToDefault && onResetToDefault()
  }, [onResetToDefault])

  const selectOptions = useMemo(() => {
    const options: Record<string, any[]> = {}

    if (filtersData) {
      Object.entries(filtersData).forEach(([key, value]) => {
        if (Array.isArray(value) && value.length > 0) {
          options[key] = value
        }
      })
    }

    return options
  }, [filtersData])

  const handleCheckboxSelectChange = useCallback(
    (columnId: string, option: any, checked: boolean) => {
      setPendingFilters((prev) => {
        const currentOptions = prev[columnId] || []
        const optionIds = Array.isArray(option.id)
          ? option.id.map((id: number) => id.toString())
          : [option.id.toString()]

        let newOptions
        if (checked) {
          newOptions = Array.from(new Set([...currentOptions, ...optionIds]))
        } else {
          newOptions = currentOptions.filter((id: string) => !optionIds.includes(id))
        }

        return {
          ...prev,
          [columnId]: newOptions.length > 0 ? newOptions : undefined
        }
      })
    },
    []
  )

  const handleCheckboxChange = useCallback((columnId: string, selectedValues: string[]) => {
    setPendingFilters((prev) => ({
      ...prev,
      [columnId]: selectedValues.length > 0 ? selectedValues : undefined
    }))
  }, [])

  const renderCheckboxContent = (column: Column<T, unknown>) => {
    const options = selectOptions[column.id] || []
    const selectedOptions = pendingFilters[column.id] || []

    const allPossibleIds = Array.from(
      new Set(
        options.flatMap((option) =>
          Array.isArray(option.id)
            ? option.id.map((id: number) => id.toString())
            : [option.id.toString()]
        )
      )
    )
    const allSelected =
      allPossibleIds.length === selectedOptions.length &&
      allPossibleIds.every((id) => selectedOptions.includes(id))

    return (
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <Checkbox
            id={`${column.id}-select-all`}
            checked={allSelected}
            onCheckedChange={(checked) => {
              if (checked) {
                handleCheckboxChange(column.id, allPossibleIds)
              } else {
                handleCheckboxChange(column.id, [])
              }
            }}
          />
          <label htmlFor={`${column.id}-select-all`} className="text-sm font-medium">
            Select All
          </label>
        </div>
        {options.map((option) => (
          <div
            key={Array.isArray(option.id) ? option.id.join('-') : option.id}
            className="flex items-center space-x-3"
          >
            <Checkbox
              id={`${column.id}-${Array.isArray(option.id) ? option.id.join('-') : option.id}`}
              checked={
                Array.isArray(option.id)
                  ? option.id.every((id: number) => selectedOptions.includes(id.toString()))
                  : selectedOptions.includes(option.id.toString())
              }
              onCheckedChange={(checked) =>
                handleCheckboxSelectChange(column.id, option, checked as boolean)
              }
            />
            <label
              htmlFor={`${column.id}-${Array.isArray(option.id) ? option.id.join('-') : option.id}`}
              className="text-sm"
            >
              {option.display}
            </label>
          </div>
        ))}
      </div>
    )
  }

  const renderSelectDropdownFilters = () => {
    const dropdownFilters = columns.filter(
      (column) => column.columnDef.meta?.filterType === 'selectDropdown'
    )
    if (dropdownFilters.length === 0) return null

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {dropdownFilters.map((column) => {
          const selectedOptions = pendingFilters[column.id] || []
          return (
            <div key={column.id} className="space-y-2">
              <Label className="text-sm font-semibold">
                {column.columnDef.meta?.filterLabel || (column.columnDef.header as string)}
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outlined" className="w-full justify-between">
                    <span className="truncate">
                      {selectedOptions.length > 0
                        ? `Selected ${selectedOptions.length} items`
                        : 'Select options...'}
                    </span>
                    <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="p-4 max-h-[270px] overflow-y-auto">
                  {renderCheckboxContent(column)}
                </PopoverContent>
              </Popover>
            </div>
          )
        })}
      </div>
    )
  }

  const handleTextChange = useCallback((columnId: string, value: string) => {
    setPendingFilters((prev) => ({
      ...prev,
      [columnId]: value.trim() || undefined
    }))
  }, [])

  const renderTextFilters = () => {
    const textFilters = columns.filter((column) => column.columnDef.meta?.filterType === 'text')
    if (textFilters.length === 0) return null

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {textFilters.map((column) => (
          <div key={column.id} className="space-y-2">
            <Label className="text-sm font-semibold">
              {column.columnDef.meta?.filterLabel || (column.columnDef.header as string)}
            </Label>
            <InputText
              placeholder={`Search ${column.columnDef.meta?.filterLabel || (column.columnDef.header as string)}...`}
              value={pendingFilters[column.id] || ''}
              onChange={(e) => handleTextChange(column.id, e.target.value)}
              className="w-full"
            />
          </div>
        ))}
      </div>
    )
  }

  const handleDateRangeChange = useCallback(
    (columnId: string, range: FlexibleDateRange | undefined) => {
      setDateRanges((prev) => ({ ...prev, [columnId]: range || {} }))
      setPendingFilters((prev) => {
        const newFilters = { ...prev }
        if (range?.from) {
          newFilters[`${columnId}From`] = startOfDay(range.from).toISOString()
        } else {
          delete newFilters[`${columnId}From`]
        }
        if (range?.to) {
          newFilters[`${columnId}To`] = endOfDay(range.to).toISOString()
        } else {
          delete newFilters[`${columnId}To`]
        }
        return newFilters
      })
    },
    []
  )

  const renderDateRangeFilters = () => {
    const dateFilters = columns.filter((column) => column.columnDef.meta?.filterType === 'range')
    if (dateFilters.length === 0) return null

    return (
      <div className="flex flex-row flex-wrap gap-6 gap-y-6">
        {dateFilters.map((column) => (
          <div key={column.id} className="space-y-2 min-w-[240px]">
            <Label className="text-sm font-semibold">
              {column.columnDef.meta?.filterLabel || (column.columnDef.header as string)}
            </Label>
            <DateRangePicker
              value={dateRanges[column.id] || { from: undefined, to: undefined }}
              onChange={(range) => handleDateRangeChange(column.id, range)}
            />
          </div>
        ))}
      </div>
    )
  }

  const handleBooleanChange = useCallback((columnId: string, value: boolean) => {
    setPendingFilters((prev) => ({
      ...prev,
      [columnId]: value
    }))
  }, [])

  const renderBooleanFilters = () => {
    const booleanFilters = columns.filter(
      (column) => column.columnDef.meta?.filterType === 'boolean'
    )
    if (booleanFilters.length === 0) return null

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {booleanFilters.map((column) => {
          const options = selectOptions[column.id] || []
          const currentValue = pendingFilters[column.id]

          return (
            <div key={column.id} className="space-y-2">
              <Label className="text-sm font-semibold">
                {column.columnDef.meta?.filterLabel || (column.columnDef.header as string)}
              </Label>
              <Select
                className="w-full h-auto py-3 px-3 text-base"
                value={options.find((opt) => opt.value === currentValue)}
                onChange={(option) =>
                  handleBooleanChange(column.id, option.value as unknown as boolean)
                }
                options={options}
                placeholder={`Select ${column.columnDef.meta?.filterLabel ?? column.id}`}
              />
            </div>
          )
        })}
      </div>
    )
  }

  const renderBasicSelectFilters = () => {
    const basicSelectFilters = columns.filter(
      (column) => column.columnDef.meta?.filterType === 'select'
    )
    if (basicSelectFilters.length === 0) return null

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {basicSelectFilters.map((column) => (
          <div key={column.id} className="space-y-3">
            <Label className="text-sm font-semibold">{column.columnDef.header as string}</Label>
            <div className="space-y-4 ml-1">{renderCheckboxContent(column)}</div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="bg-white p-6 rounded-lg space-y-6 border mb-5">
      {renderTextFilters()}
      {columns.some((col) => col.columnDef.meta?.filterType === 'text') && <Separator />}
      {renderBooleanFilters()}
      {columns.some((col) => col.columnDef.meta?.filterType === 'boolean') && <Separator />}
      {renderSelectDropdownFilters()}
      {columns.some((col) => col.columnDef.meta?.filterType === 'selectDropdown') &&
        columns.some((col) => col.columnDef.meta?.filterType === 'range') && <Separator />}
      {renderDateRangeFilters()}
      {(columns.some((col) => col.columnDef.meta?.filterType === 'selectDropdown') ||
        columns.some((col) => col.columnDef.meta?.filterType === 'range')) &&
        columns.some((col) => col.columnDef.meta?.filterType === 'select') && <Separator />}
      {renderBasicSelectFilters()}
      <div className="flex justify-end space-x-4 mt-6">
        <Button variant="outlined" onClick={handleReset}>
          Reset
        </Button>
        <Button onClick={handleApply}>Apply Filters</Button>
      </div>
    </div>
  )
}
