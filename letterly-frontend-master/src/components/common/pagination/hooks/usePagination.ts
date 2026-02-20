import { useState, useEffect } from 'react'
import { range } from '../utils/range'

interface UsePaginationProps {
  totalPages: number
  initialPage?: number
  maxVisiblePages?: number
}

interface UsePaginationResult {
  currentPage: number
  pageNumbers: (number | 'ellipsis')[]
  goToPage: (page: number) => void
  goToPreviousPage: () => void
  goToNextPage: () => void
  canGoToPreviousPage: boolean
  canGoToNextPage: boolean
}

export const usePagination = ({
  totalPages,
  initialPage = 1,
  maxVisiblePages = 7
}: UsePaginationProps): UsePaginationResult => {
  const [currentPage, setCurrentPage] = useState(initialPage)

  // Sync with external initialPage changes (e.g., from URL)
  useEffect(() => {
    if (initialPage !== currentPage && initialPage >= 1 && initialPage <= totalPages) {
      setCurrentPage(initialPage)
    }
  }, [initialPage, totalPages, currentPage])

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [totalPages, currentPage])

  const getPageNumbers = (): (number | 'ellipsis')[] => {
    const numbers: (number | 'ellipsis')[] = []
    const halfVisible = Math.floor(maxVisiblePages / 2)

    if (totalPages <= maxVisiblePages) {
      // If the total number of pages is less than or equal to maxVisiblePages,
      // we simply show all the pages
      for (let i = 1; i <= totalPages; i++) {
        numbers.push(i)
      }
    } else {
      // Always show first page
      numbers.push(1)

      let startPage: number
      let endPage: number

      if (currentPage <= halfVisible + 1) {
        // case when near start
        startPage = 2
        endPage = maxVisiblePages - 1
        numbers.push(...range(startPage, endPage))
        numbers.push('ellipsis')
      } else if (currentPage >= totalPages - halfVisible) {
        // case near end
        startPage = totalPages - (maxVisiblePages - 2)
        endPage = totalPages - 1
        numbers.push('ellipsis')
        numbers.push(...range(startPage, endPage))
      } else {
        // case when in middle
        startPage = currentPage - halfVisible + 1
        endPage = currentPage + halfVisible - 1
        numbers.push('ellipsis')
        numbers.push(...range(startPage, endPage))
        numbers.push('ellipsis')
      }

      // always show last page
      numbers.push(totalPages)
    }

    return numbers
  }

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
    }
  }

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1)
    }
  }

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1)
    }
  }

  return {
    currentPage,
    pageNumbers: getPageNumbers(),
    goToPage,
    goToPreviousPage,
    goToNextPage,
    canGoToPreviousPage: currentPage > 1,
    canGoToNextPage: currentPage < totalPages
  }
}
