import { FilterIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useFiltersRefactorLayout } from './filters-layout-provider'

interface FiltersTriggerProps {
  className?: string
  filtersValues: Record<string, any>
}

export function FiltersTrigger({ className, filtersValues }: FiltersTriggerProps) {
  const { isFiltersOpen, toggleFilters } = useFiltersRefactorLayout()
  const activeFiltersCount = Object.keys(filtersValues).length

  return (
    <Button
      variant="outlined"
      onClick={toggleFilters}
      className={`${isFiltersOpen ? 'border-primary' : ''} ${className}`}
    >
      {isFiltersOpen ? 'Hide Filters' : 'Show Filters'}
      <FilterIcon className="ml-2 h-4 w-4" />
      {activeFiltersCount > 0 && (
        <span className="ml-2 text-white text-xs bg-primary rounded-full h-5 w-5 flex items-center justify-center">
          {activeFiltersCount}
        </span>
      )}
    </Button>
  )
}
