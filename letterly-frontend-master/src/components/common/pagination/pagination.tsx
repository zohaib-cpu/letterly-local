import React, { useState, useEffect } from 'react'

import { Input } from 'components/ui/input'
import {
  Pagination as ShadcnPagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious
} from 'components/ui/pagination'
import { usePagination } from './hooks/usePagination'

export type PaginationControlsProps = {
  currentPage: number
  totalPages: number
  pageSize: number
  totalRecords: number
  onPageChange: (page: number) => void
}

const Pagination: React.FC<PaginationControlsProps> = ({
  currentPage: externalCurrentPage,
  totalPages,
  pageSize,
  totalRecords,
  onPageChange
}) => {
  const {
    currentPage,
    pageNumbers,
    goToPage,
    goToPreviousPage,
    goToNextPage,
    canGoToPreviousPage,
    canGoToNextPage
  } = usePagination({ totalPages, initialPage: externalCurrentPage })

  const [inputPage, setInputPage] = useState(currentPage.toString())

  useEffect(() => {
    setInputPage(currentPage.toString())
  }, [currentPage])

  // Handle page changes from user interactions
  const handleGoToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      goToPage(page)
      onPageChange(page)
    }
  }

  const handleGoToPreviousPage = () => {
    if (canGoToPreviousPage && currentPage > 1) {
      const newPage = currentPage - 1
      goToPreviousPage()
      onPageChange(newPage)
    }
  }

  const handleGoToNextPage = () => {
    if (canGoToNextPage && currentPage < totalPages) {
      const newPage = currentPage + 1
      goToNextPage()
      onPageChange(newPage)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputPage(e.target.value)
  }

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const page = parseInt(inputPage)
      if (page >= 1 && page <= totalPages) {
        handleGoToPage(page)
      }
    }
  }

  return (
    <div className="flex flex-row justify-start md:justify-between flex-wrap items-center gap-4 py-4">
      <div className="text-sm text-gray-400">
        Showing data {(currentPage - 1) * pageSize + 1} to{' '}
        {Math.min(currentPage * pageSize, totalRecords)} of {totalRecords} records
      </div>
      <ShadcnPagination className="justify-self-end">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              onClick={handleGoToPreviousPage}
              className={!canGoToPreviousPage ? 'pointer-events-none opacity-50' : ''}
            />
          </PaginationItem>
          {pageNumbers.map((pageNumber, index) => (
            <PaginationItem key={index}>
              {pageNumber === 'ellipsis' ? (
                <PaginationEllipsis />
              ) : pageNumber === currentPage ? (
                <Input
                  type="text"
                  value={inputPage}
                  onChange={handleInputChange}
                  onKeyDown={handleInputKeyDown}
                  className="h-9 px-2 text-center border text-pagination text-sm font-bold p-0 w-9"
                />
              ) : (
                <PaginationLink
                  className="justify-center"
                  isActive={pageNumber === currentPage}
                  onClick={() => handleGoToPage(pageNumber)}
                >
                  {pageNumber}
                </PaginationLink>
              )}
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationNext
              onClick={handleGoToNextPage}
              className={!canGoToNextPage ? 'pointer-events-none opacity-50' : ''}
            />
          </PaginationItem>
        </PaginationContent>
      </ShadcnPagination>
    </div>
  )
}

export default Pagination
