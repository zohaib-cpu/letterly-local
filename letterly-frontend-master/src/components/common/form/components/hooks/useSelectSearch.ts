import { useDebouncedCallback } from '@/hooks/useDebouncesCallback'
import { useCallback, useState } from 'react'

export const useSelectSearch = (onSearch?: (value: string) => void, searchQuery = false) => {
  const [inputValue, setInputValue] = useState('')

  const debouncedSearch = useDebouncedCallback((value: string) => {
    if (searchQuery && onSearch) {
      onSearch(value)
    }
  }, 300)

  const handleSearchInput = useCallback(
    (value: string) => {
      setInputValue(value)
      if (searchQuery && onSearch) {
        debouncedSearch(value)
      }
    },
    [searchQuery, onSearch, debouncedSearch]
  )

  return {
    inputValue,
    setInputValue,
    handleSearchInput
  }
}
