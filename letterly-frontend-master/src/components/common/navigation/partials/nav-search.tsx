'use client'

import React from 'react'
import { Search, X } from 'lucide-react'
import { Input } from 'components/ui/input'
import { Button } from 'components/ui/button'
import { cn } from 'utils/cn'
import { useSearch } from '../../../pages/shared/shared-search/hooks/useSearch'

export const NavSearch: React.FC = () => {
  const { search, handleSearch, handleToggle, handleKeyPress, isExpanded } = useSearch()

  const sharedInputProps = {
    value: search,
    onChange: handleSearch,
    onKeyPress: handleKeyPress,
    placeholder: 'Search',
    className: cn(
      'bg-white placeholder-gray-500 py-2 rounded-[40px] h-full text-sm text-gray-900',
      'transition-all duration-300'
    )
  }

  return (
    <div className={cn('flex items-center h-full mr-3')}>
      <div className="hidden md:block w-full">
        <div className="relative w-full">
          <Input
            {...sharedInputProps}
            className={cn(sharedInputProps.className, 'pl-6 pr-10 w-full xl:w-[350px]')}
          />
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 hover:bg-transparent"
          >
            <Search className="h-4 w-4 text-gray-500" />
          </Button>
        </div>
      </div>

      <div className="md:hidden">
        <div
          className={cn(
            'flex items-center transition-all',
            `duration-300 ease-in-out`,
            isExpanded ? `w-[300px]` : 'w-10'
          )}
        >
          <div className="relative flex items-center w-full">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleToggle}
              className={cn(
                'transition-colors duration-300',
                isExpanded
                  ? 'absolute left-2 z-10 text-gray-500 hover:text-gray-700'
                  : 'text-white hover:text-white'
              )}
            >
              <Search className="h-5 w-5" />
            </Button>

            {isExpanded && (
              <div className="w-full">
                <Input
                  {...sharedInputProps}
                  className={cn(sharedInputProps.className, 'pl-12 pr-10 w-full mr-3')}
                  autoFocus
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleToggle}
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 hover:bg-transparent"
                >
                  <X className="h-4 w-4 text-gray-500" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
