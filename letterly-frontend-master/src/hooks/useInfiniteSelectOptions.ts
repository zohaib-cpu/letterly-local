import { useState, useMemo } from 'react'

interface UseInfiniteSelectOptionsProps {
  minSearchLength?: number
  initialSearch?: string
}

export const useInfiniteSelectOptions = ({
  minSearchLength = 2,
  initialSearch
}: UseInfiniteSelectOptionsProps = {}) => {
  const [isInitialLoad, setIsInitialLoad] = useState(true)
  const [searchTerm, setSearchTerm] = useState<string>(initialSearch || '')

  const handleSearch = (value: string) => {
    setSearchTerm(value)
  }

  const searchParams = useMemo(() => {
    if (typeof searchTerm === 'string' && searchTerm.length >= minSearchLength) {
      return { search: searchTerm }
    }
    return {}
  }, [searchTerm, minSearchLength])

  return {
    searchTerm,
    isInitialLoad,
    setIsInitialLoad,
    handleSearch,
    searchParams
  }
}
