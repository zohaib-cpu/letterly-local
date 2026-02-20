import { useState, useEffect, useMemo, useRef } from 'react'
import { useInfiniteAdminFiltersClassesWithProgramCourse } from '@/services/infiniteQuery/useInfiniteAdminFiltersClassesWithProgramCourse'

export const useFiltersAdminClassesWithProgramCourse = (organization: string) => {
  const [isInitialLoad, setIsInitialLoad] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const searchTimeoutRef = useRef<NodeJS.Timeout>()
  const [originalData, setOriginalData] = useState<any[]>([])
  const [searchResults, setSearchResults] = useState<any[]>([])

  // Server-side search query
  const searchParams = useMemo(() => {
    if (searchTerm.trim().length >= 2) {
      return { search: searchTerm.trim() }
    }
    return {}
  }, [searchTerm])

  // Query for search results when search term exists
  const { data: searchData, isLoading: isSearchLoading } =
    useInfiniteAdminFiltersClassesWithProgramCourse([
      organization,
      {
        take: 10,
        ...searchParams
      },
      {}
    ])

  // Always load original data without search params
  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteAdminFiltersClassesWithProgramCourse([
      organization,
      {
        take: 10 // Load more data for better experience
      },
      {}
    ])

  useEffect(() => {
    if (data && isInitialLoad) {
      setIsInitialLoad(false)
    }
  }, [data, isInitialLoad, setIsInitialLoad])

  // Store original data and never change it
  useEffect(() => {
    if (data?.pages) {
      const allData = data.pages.flatMap((page) => page.data?.data || [])
      setOriginalData(allData)
    }
  }, [data?.pages])

  // Store search results
  useEffect(() => {
    if (searchData?.pages) {
      const allSearchData = searchData.pages.flatMap((page) => page.data?.data || [])
      setSearchResults(allSearchData)
    }
  }, [searchData?.pages])

  // Return filtered data when searching, original data when not searching
  const infiniteData = useMemo(() => {
    if (!searchTerm.trim()) return originalData

    // First try local search
    const lowerSearchTerm = searchTerm.toLowerCase()
    const localResults = originalData.filter((item: any) => {
      const displayName = item.display || item.name || item.code || ''
      return displayName.toLowerCase().includes(lowerSearchTerm)
    })

    // If local search has results, use them
    if (localResults.length > 0) {
      return localResults
    }

    // If no local results and search term is long enough, use server results
    if (searchTerm.trim().length >= 2) {
      return searchResults
    }

    return originalData
  }, [originalData, searchTerm, searchResults])

  const handleSearch = (value: string) => {
    setSearchTerm(value)

    // Clear previous timeout
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current)
    }

    // Show searching indicator immediately
    setIsSearching(true)

    // Debounce to show loading indicator
    searchTimeoutRef.current = setTimeout(() => {
      setIsSearching(false)
    }, 300)
  }

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current)
      }
    }
  }, [])

  return {
    infiniteData,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isFetching: isSearching || isFetching || isSearchLoading, // Show loading during search
    isError,
    error,
    isInitialLoad,
    handleSearch
  }
}
