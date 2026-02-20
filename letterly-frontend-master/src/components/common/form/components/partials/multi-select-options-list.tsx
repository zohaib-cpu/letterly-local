import React from 'react'
import { Check } from 'lucide-react'
import { CommandGroup, CommandItem, CommandSeparator } from '@/components/ui/command'
import { Spinner } from '@/components/common/spinner/spinner'
import { cn } from '@/utils/cn'
import { Option, OptionGroup, groupOptions } from '../utils/utils'

interface MultiSelectOptionsListProps<T = number> {
  options: Option<T>[]
  groups?: OptionGroup[]
  selectedValues: Option<T>[]
  onOptionSelect: (option: Option<T>) => void
  infiniteScroll?: boolean
  isLoading?: boolean
  lastElementRef: (node: HTMLDivElement) => void
}

export const MultiSelectOptionsList = <T extends string | number = number>({
  options,
  groups,
  selectedValues,
  onOptionSelect,
  infiniteScroll = false,
  isLoading = false,
  lastElementRef
}: MultiSelectOptionsListProps<T>) => {
  const groupedOptions = groupOptions(options, groups)

  const isOptionSelected = (option: Option<T>) => {
    return selectedValues.some((item) => item.value === option.value)
  }

  if (!groups) {
    return (
      <>
        <CommandGroup>
          {options.map((option, index) => {
            const isSelected = isOptionSelected(option)
            return (
              <CommandItem
                key={option.id}
                value={option.label}
                onSelect={() => onOptionSelect(option)}
                disabled={option.disabled}
                className={cn(
                  'flex items-center',
                  isSelected && 'bg-primary/10 font-medium',
                  option.disabled && 'cursor-not-allowed opacity-50'
                )}
                ref={infiniteScroll && index === options.length - 1 ? lastElementRef : null}
              >
                <Check
                  className={cn(
                    'mr-2 h-4 w-4 min-w-4',
                    isSelected ? 'opacity-100 text-primary' : 'opacity-0'
                  )}
                />
                {option.label}
              </CommandItem>
            )
          })}
        </CommandGroup>
        {infiniteScroll && isLoading && (
          <CommandItem disabled className="opacity-50 justify-center">
            <Spinner />
          </CommandItem>
        )}
      </>
    )
  }

  return (
    <>
      {groupedOptions.ungrouped.length > 0 && (
        <CommandGroup>
          {groupedOptions.ungrouped.map((option, index) => {
            const isSelected = isOptionSelected(option)
            return (
              <CommandItem
                key={option.id}
                value={option.label}
                onSelect={() => onOptionSelect(option)}
                disabled={option.disabled}
                className={cn(
                  'flex items-center',
                  isSelected && 'bg-primary/10 font-medium',
                  option.disabled && 'cursor-not-allowed opacity-50'
                )}
                ref={
                  infiniteScroll &&
                  index === groupedOptions.ungrouped.length - 1 &&
                  Object.keys(groupedOptions.grouped).length === 0
                    ? lastElementRef
                    : null
                }
              >
                <Check
                  className={cn(
                    'mr-2 h-4 w-4 min-w-4',
                    isSelected ? 'opacity-100 text-primary' : 'opacity-0'
                  )}
                />
                {option.label}
              </CommandItem>
            )
          })}
        </CommandGroup>
      )}

      {groups.map((group, groupIndex) => {
        const groupOptions = groupedOptions.grouped[group.id] || []

        if (groupOptions.length === 0) return null

        return (
          <React.Fragment key={group.id}>
            {(groupIndex > 0 || groupedOptions.ungrouped.length > 0) && <CommandSeparator />}
            <CommandGroup heading={group.label}>
              {groupOptions.map((option, index) => {
                const isSelected = isOptionSelected(option)
                const isLastInGroup = index === groupOptions.length - 1
                const isLastGroup = groupIndex === groups.length - 1
                const isLast =
                  infiniteScroll &&
                  isLastInGroup &&
                  isLastGroup &&
                  !groups
                    .slice(groupIndex + 1)
                    .some((g) => (groupedOptions.grouped[g.id] || []).length > 0)

                return (
                  <CommandItem
                    key={option.id}
                    value={option.label}
                    onSelect={() => onOptionSelect(option)}
                    disabled={option.disabled}
                    className={cn(
                      'flex items-center',
                      isSelected && 'bg-primary/10 font-medium',
                      option.disabled && 'cursor-not-allowed opacity-50'
                    )}
                    ref={isLast ? lastElementRef : null}
                  >
                    <Check
                      className={cn(
                        'mr-2 h-4 w-4 min-w-4',
                        isSelected ? 'opacity-100 text-primary' : 'opacity-0'
                      )}
                    />
                    {option.label}
                  </CommandItem>
                )
              })}
            </CommandGroup>
          </React.Fragment>
        )
      })}

      {infiniteScroll && isLoading && (
        <CommandItem disabled className="opacity-50 justify-center">
          <Spinner />
        </CommandItem>
      )}
    </>
  )
}
