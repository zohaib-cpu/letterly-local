'use client'

import { useState, useEffect, type KeyboardEvent, type ChangeEvent } from 'react'
import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { URL_PARAMS } from '../../../../../data/url-params'
import { useScope } from '../../../../../hooks/useScope'
import { Routes } from '../../../../../data/routes'

interface UseSearchProps {
  debounceDelay?: number
  minLength?: number
}

export const useSearch = ({ debounceDelay = 1000, minLength = 3 }: UseSearchProps = {}) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const searchQuery = searchParams.get(URL_PARAMS.QUERY) || ''
  const [search, setSearch] = useState(searchQuery)
  const [isExpanded, setIsExpanded] = useState(false)
  const { currentScope } = useScope()

  const searchTrim = search.trim()
  const isOnSearchPage = pathname?.includes('/search')

  const getSearchUrl = (searchTerm: string) => {
    const encodedSearch = encodeURIComponent(searchTerm.trim())
    return `${currentScope}${Routes.SEARCH}?${URL_PARAMS.QUERY}=${encodedSearch}`
  }

  useEffect(() => {
    if (!isOnSearchPage) {
      setSearch('')
    }
  }, [isOnSearchPage])

  useEffect(() => {
    if (isOnSearchPage) {
      setSearch(searchQuery)
    }
  }, [searchQuery])

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (!searchTrim || searchTrim.length < minLength) {
        if (isOnSearchPage) {
          router.replace(pathname)
        }
        return
      }

      router.push(getSearchUrl(searchTrim))
    }, debounceDelay)

    return () => clearTimeout(timeoutId)
  }, [search, debounceDelay, minLength, router, currentScope, pathname, isOnSearchPage])

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value)
  }

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchTrim.length >= minLength) {
      router.push(getSearchUrl(search))
    }
  }

  const handleToggle = () => {
    setIsExpanded((prevState) => !prevState)
    setSearch('')
  }

  return {
    search,
    isExpanded,
    handleSearch,
    handleKeyPress,
    handleToggle
  }
}
