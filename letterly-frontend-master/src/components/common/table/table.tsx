import React, { useState, useCallback } from 'react'
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getSortedRowModel,
  SortingState,
  ColumnFiltersState,
  getFilteredRowModel,
  getPaginationRowModel,
  Row,
  VisibilityState
} from '@tanstack/react-table'
import { ChevronUpIcon, ChevronDownIcon } from 'lucide-react'
import {
  Table as ShadcnTable,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import { useIsBrowser } from '../../../hooks/useIsBrowser'
import Pagination, { PaginationControlsProps } from '../pagination/pagination'
import { cn } from '@/utils/cn'

// @ts-expect-error Improve global.d.ts interface
interface TableProps<TData, TValue> extends PaginationControlsProps {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  totalPages: number
  totalRecords: number
  title?: string
  pageSize?: number
  currentPage: number
  renderSubComponent?: (props: { row: Row<TData> }) => React.ReactNode
}

export default function Table<TData, TValue>({
  columns,
  data,
  totalPages,
  totalRecords,
  title,
  pageSize = 1,
  currentPage,
  onPageChange,
  renderSubComponent
}: TableProps<TData, TValue>) {
  const initialVisibility = columns.reduce((acc, column) => {
    if (column.meta?.hidden && (column as any)?.accessorKey) {
      acc[(column as any).accessorKey as string] = false
    }
    return acc
  }, {} as VisibilityState)

  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>(initialVisibility)
  const { isSafari } = useIsBrowser()

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    onColumnFiltersChange: setColumnFilters,
    defaultColumn: {
      size: 50
    },
    state: {
      sorting,
      columnVisibility,
      columnFilters,
      pagination: {
        pageIndex: currentPage - 1,
        pageSize
      }
    },
    manualPagination: true,
    pageCount: totalPages
  })

  const renderHeader = useCallback(() => {
    if (!title) {
      return null
    }
    return (
      <>
        <div className="flex items-center justify-between py-4">
          <div className="flex flex-row gap-4 items-center">
            <h2 className="text-2xl font-semibold min-w-fit">{title}</h2>
          </div>
        </div>
      </>
    )
  }, [title, data, table, pageSize])

  const renderTableHeader = useCallback(() => {
    return (
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id}>
            {headerGroup.headers.map((header) => {
              return (
                <TableHead key={header.id} style={{ minWidth: header.getSize() }}>
                  {header.isPlaceholder ? null : (
                    <>
                      {header.column.columnDef.header === '' ? (
                        <div className="w-full h-full" />
                      ) : (
                        <div
                          className="flex items-center space-x-2 cursor-pointer select-none"
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          <span className="font-semibold text-sm text-gray-400">
                            {flexRender(header.column.columnDef.header, header.getContext())}
                          </span>
                          <span className="flex flex-col">
                            <ChevronUpIcon
                              className="h-2 w-2"
                              style={{
                                color:
                                  header.column.getIsSorted() === 'asc' ? 'currentColor' : '#9CA3AF'
                              }}
                            />
                            <ChevronDownIcon
                              className="h-2 w-2"
                              style={{
                                color:
                                  header.column.getIsSorted() === 'desc'
                                    ? 'currentColor'
                                    : '#9CA3AF'
                              }}
                            />
                          </span>
                        </div>
                      )}
                    </>
                  )}
                </TableHead>
              )
            })}
          </TableRow>
        ))}
      </TableHeader>
    )
  }, [table])

  const renderTableBody = useCallback(() => {
    return (
      <TableBody>
        {table.getRowModel().rows.length ? (
          table.getRowModel().rows.map((row) => {
            // Check if any column has rowClickTrigger meta to enable row click functionality
            const hasRowClickTrigger = row
              .getVisibleCells()
              .some((cell) => cell.column.columnDef.meta?.rowClickTrigger)

            const handleRowClick = (e: React.MouseEvent) => {
              // Prevent dialog trigger when clicking on interactive elements (buttons, links, etc.)
              const target = e.target as HTMLElement
              if (
                target.tagName === 'BUTTON' ||
                target.tagName === 'A' ||
                target.closest('button') ||
                target.closest('a') ||
                target.closest('[role="button"]')
              ) {
                return
              }

              // Programmatically click the hidden trigger button to open dialog
              if (hasRowClickTrigger) {
                const triggerButton = document.querySelector(
                  `button[data-row-id="${row.id}"]`
                ) as HTMLButtonElement
                if (triggerButton) {
                  triggerButton.click()
                }
              }
            }

            return (
              <React.Fragment key={row.id}>
                <TableRow
                  data-state={row.getIsSelected() && 'selected'}
                  className={cn(
                    'relative',
                    hasRowClickTrigger && 'cursor-pointer hover:!bg-gray-100'
                  )}
                  onClick={hasRowClickTrigger ? handleRowClick : undefined}
                >
                  {row.getVisibleCells().map((cell) => {
                    const isWholeRowClickable = cell.column.columnDef.meta?.wholeRowClickable

                    return (
                      <TableCell
                        key={cell.id}
                        className={cn(
                          'group',
                          isWholeRowClickable && !isSafari && 'w-full h-full lg:absolute lg:right-0'
                        )}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    )
                  })}
                </TableRow>
                {row.getIsExpanded() && renderSubComponent && renderSubComponent({ row })}
              </React.Fragment>
            )
          })
        ) : (
          <TableRow>
            <TableCell colSpan={columns.length} className="h-24 text-center">
              No results.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    )
  }, [table, columns, renderSubComponent, isSafari])

  return (
    <>
      {renderHeader()}
      <ShadcnTable>
        {renderTableHeader()}
        {renderTableBody()}
      </ShadcnTable>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={pageSize}
        totalRecords={totalRecords}
        onPageChange={onPageChange}
      />
    </>
  )
}
