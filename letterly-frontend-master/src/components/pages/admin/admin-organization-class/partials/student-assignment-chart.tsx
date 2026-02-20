'use client'

import React, { useMemo, useState, useEffect, useCallback } from 'react'
import { useClassStudents } from '@/services/query/useClassStudents'
import { useAdminAssignments } from '@/services/query/useAdminAssignments'
import { useOrganization } from '@/hooks/useOrganization'
import { useClassId } from '@/hooks/useClassId'
import { useClassTopicId } from '@/hooks/useClassTopicId'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { ViewError } from '@/components/common/view-error/view-error'
import { SimpleUserDto, AssignmentDto } from '@/services/LetterlyApi'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  RotateCcw,
  RotateCw,
  Hash,
  Type,
  Search,
  ChevronUp,
  ChevronDown,
  Minimize2,
  Maximize2,
  X,
  Eye,
  EyeOff
} from 'lucide-react'
import { getBadgeVariant } from '@/utils/get-badge-variant'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { useScope } from '@/hooks/useScope'
import { Routes } from '@/data/routes'
import { URL_PARAMS } from '@/data/url-params'
import { slugify } from '@/utils/slugify'
import Link from 'next/link'
import {
  useStudentAssignmentStatusMatrix,
  StudentAssignmentStatusMatrixResponseDto
} from '@/services/query/useStudentAssignmentStatusMatrix'
import { AdminAssignmentOverviewModal } from '@/components/common/admin-assignment-overview-modal'
import { useIsAdmin } from '@/hooks/useIsAdmin'

// LocalStorage keys for persisting user preferences
const STORAGE_KEYS = {
  VERTICAL_HEADERS: 'letterly_student_chart_vertical_headers',
  SHOW_SUM_WITH_TEXT: 'letterly_student_chart_show_sum_with_text',
  SORT_FIELD: 'letterly_student_chart_sort_field',
  SORT_DIRECTION: 'letterly_student_chart_sort_direction',
  HEADER_COLLAPSED: 'letterly_student_chart_header_collapsed',
  SHOW_ZERO_SUMS: 'letterly_student_chart_show_zero_sums'
}

// Helper functions for localStorage operations
const getStoredBoolean = (key: string, defaultValue: boolean): boolean => {
  if (typeof window === 'undefined') return defaultValue
  try {
    const stored = localStorage.getItem(key)
    return stored !== null ? JSON.parse(stored) : defaultValue
  } catch {
    return defaultValue
  }
}

const setStoredBoolean = (key: string, value: boolean): void => {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Silently fail if localStorage is not available
  }
}

const getStoredString = (key: string, defaultValue: string): string => {
  if (typeof window === 'undefined') return defaultValue
  try {
    const stored = localStorage.getItem(key)
    return stored !== null ? stored : defaultValue
  } catch {
    return defaultValue
  }
}

const setStoredString = (key: string, value: string): void => {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(key, value)
  } catch {
    // Silently fail if localStorage is not available
  }
}

// Helper function to get status for a student-assignment combination from the status matrix
const getStatusForStudentAssignment = (
  student: SimpleUserDto,
  assignment: AssignmentDto,
  statusMatrix: any[] = []
): string => {
  // Find the status from the real data
  const statusEntry = statusMatrix.find(
    (entry) => entry.studentId === student.id && entry.assignmentId === assignment.id
  )

  return statusEntry?.status || 'Not Started'
}

// Sorting types
type SortField = 'name' | 'coach' | `assignment-${number}`
type SortDirection = 'asc' | 'desc'

// Sortable header component
interface SortableHeaderProps {
  field: SortField
  currentSortField: SortField
  currentSortDirection: SortDirection
  onSort: (field: SortField) => void
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  title?: string
  resizable?: boolean
  colKey?: string
  width?: number
  onResizeStart?: (key: string, startWidth: number, e: React.MouseEvent | React.TouchEvent) => void
}

const SortableHeader: React.FC<SortableHeaderProps> = ({
  field,
  currentSortField,
  currentSortDirection,
  onSort,
  children,
  className = '',
  style,
  title,
  resizable = false,
  colKey,
  width,
  onResizeStart
}) => {
  const isActive = currentSortField === field
  const isAsc = isActive && currentSortDirection === 'asc'
  const isDesc = isActive && currentSortDirection === 'desc'

  const combinedStyle: React.CSSProperties = {
    ...(style || {}),
    ...(typeof width === 'number' ? { width, minWidth: width } : {})
  }

  return (
    <th
      className={`transition-colors sticky top-0 z-20 bg-gray-50 ${className} relative group select-none`}
      style={combinedStyle}
      title={title}
    >
      <div
        className="flex items-center gap-1 pr-4 sm:pr-6 cursor-pointer"
        onClick={() => onSort(field)}
      >
        <div className="flex-1">{children}</div>
        <div className="flex flex-col">
          <ChevronUp className={`h-3 w-3 ${isAsc ? 'text-blue-600' : 'text-gray-300'}`} />
          <ChevronDown className={`h-3 w-3 -mt-1 ${isDesc ? 'text-blue-600' : 'text-gray-300'}`} />
        </div>
      </div>
      {resizable && colKey && (
        <div
          className="absolute top-0 right-0 h-full w-4 md:w-5 cursor-col-resize touch-none opacity-0 group-hover:opacity-100 transition-opacity z-10"
          onMouseDown={(e) => {
            e.stopPropagation()
            e.preventDefault()
            onResizeStart && onResizeStart(colKey, (combinedStyle.width as number) || 0, e)
          }}
          onTouchStart={(e) => {
            e.stopPropagation()
            e.preventDefault()
            onResizeStart && onResizeStart(colKey, (combinedStyle.width as number) || 0, e)
          }}
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize column"
        />
      )}
    </th>
  )
}

interface StudentAssignmentChartProps {
  className?: string
}

export const StudentAssignmentChart: React.FC<StudentAssignmentChartProps> = ({ className }) => {
  const { organization } = useOrganization()
  const { classId } = useClassId()
  const { classTopicId } = useClassTopicId()
  const [isVerticalHeaders, setIsVerticalHeaders] = useState(() =>
    getStoredBoolean(STORAGE_KEYS.VERTICAL_HEADERS, false)
  )
  const [showSumWithText, setShowSumWithText] = useState(() =>
    getStoredBoolean(STORAGE_KEYS.SHOW_SUM_WITH_TEXT, false)
  ) // false = sum only, true = sum with text
  const [isHeaderCollapsed, setIsHeaderCollapsed] = useState(() =>
    getStoredBoolean(STORAGE_KEYS.HEADER_COLLAPSED, false)
  )
  const [showZeroSums, setShowZeroSums] = useState(() =>
    getStoredBoolean(STORAGE_KEYS.SHOW_ZERO_SUMS, false)
  ) // false = hide zero counts (default), true = show zero counts
  const [searchQuery, setSearchQuery] = useState('')
  const [sortState, setSortState] = useState<{
    field: SortField
    direction: SortDirection
  }>(() => ({
    field: getStoredString(STORAGE_KEYS.SORT_FIELD, 'name') as SortField,
    direction: getStoredString(STORAGE_KEYS.SORT_DIRECTION, 'asc') as SortDirection
  }))
  const [columnWidths, setColumnWidths] = useState<Record<string, number>>(() => {
    if (typeof window === 'undefined') return {}
    try {
      const key = `student_chart_widths:${organization}:${classId}:${classTopicId || 'none'}`
      const raw = localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as Record<string, number>) : {}
    } catch {
      return {}
    }
  })

  useEffect(() => {
    try {
      const key = `student_chart_widths:${organization}:${classId}:${classTopicId || 'none'}`
      localStorage.setItem(key, JSON.stringify(columnWidths))
    } catch (error) {
      void error
    }
  }, [columnWidths, organization, classId, classTopicId])

  const startResize = useCallback(
    (key: string, startWidth: number, e: React.MouseEvent | React.TouchEvent) => {
      const startX = 'touches' in e ? e.touches[0].clientX : e.clientX
      const thEl = (e.currentTarget as HTMLElement)?.parentElement as HTMLElement | null
      const domWidth = thEl ? thEl.getBoundingClientRect().width : 0
      const initial = (columnWidths[key] || startWidth || domWidth || 160) as number

      let moved = false
      const threshold = 4

      const onMove = (ev: MouseEvent | TouchEvent) => {
        let currentX: number
        if ('touches' in ev) {
          currentX = (ev as TouchEvent).touches[0].clientX
        } else {
          currentX = (ev as MouseEvent).clientX
        }
        const delta = currentX - startX
        if (!moved && Math.abs(delta) < threshold) return
        moved = true
        let viewportCap = 1200
        if (typeof window !== 'undefined') {
          viewportCap = Math.max(400, Math.floor(window.innerWidth * 0.6))
        }
        const maxCap = Math.min(1200, viewportCap)
        const next = Math.min(maxCap, Math.max(100, initial + delta))
        setColumnWidths((prev) => ({ ...prev, [key]: next }))
      }

      const onUp = () => {
        window.removeEventListener('mousemove', onMove as any)
        window.removeEventListener('mouseup', onUp)
        window.removeEventListener('touchmove', onMove as any)
        window.removeEventListener('touchend', onUp)
      }

      window.addEventListener('mousemove', onMove as any)
      window.addEventListener('mouseup', onUp)
      window.addEventListener('touchmove', onMove as any, { passive: false })
      window.addEventListener('touchend', onUp)
    },
    [columnWidths]
  )

  const handleToggleSumDisplay = useCallback(() => {
    setShowSumWithText((prev) => !prev)
  }, [])

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
  }, [])

  const handleSort = useCallback((field: SortField) => {
    setSortState((prevState) => {
      if (prevState.field === field) {
        // Toggle direction if same field
        const newDirection = prevState.direction === 'asc' ? 'desc' : 'asc'
        return { field, direction: newDirection }
      } else {
        // New field, default to ascending
        return { field, direction: 'asc' }
      }
    })
  }, [])

  // Persist settings to localStorage when they change
  useEffect(() => {
    setStoredBoolean(STORAGE_KEYS.VERTICAL_HEADERS, isVerticalHeaders)
  }, [isVerticalHeaders])

  useEffect(() => {
    setStoredBoolean(STORAGE_KEYS.SHOW_SUM_WITH_TEXT, showSumWithText)
  }, [showSumWithText])

  useEffect(() => {
    setStoredBoolean(STORAGE_KEYS.HEADER_COLLAPSED, isHeaderCollapsed)
  }, [isHeaderCollapsed])

  useEffect(() => {
    setStoredBoolean(STORAGE_KEYS.SHOW_ZERO_SUMS, showZeroSums)
  }, [showZeroSums])

  useEffect(() => {
    setStoredString(STORAGE_KEYS.SORT_FIELD, sortState.field)
    setStoredString(STORAGE_KEYS.SORT_DIRECTION, sortState.direction)
  }, [sortState])

  // Fetch students
  const {
    data: studentsData,
    error: studentsError,
    isError: isStudentsError,
    isPending: isStudentsPending
  } = useClassStudents([classId, organization], { enabled: !!classId && !!organization })

  // Fetch assignments for the current class topic
  const {
    data: assignmentsData,
    error: assignmentsError,
    isError: isAssignmentsError,
    isPending: isAssignmentsPending
  } = useAdminAssignments([organization, classId, classTopicId || 0, {}, {}], {
    enabled: !!classId && !!organization && !!classTopicId
  })

  // All students from API (used for API requests)
  const allStudents: SimpleUserDto[] = useMemo(() => {
    if (Array.isArray(studentsData)) {
      return studentsData
    }
    if (
      studentsData &&
      typeof studentsData === 'object' &&
      'data' in studentsData &&
      Array.isArray(studentsData.data)
    ) {
      return studentsData.data as SimpleUserDto[]
    }
    return []
  }, [studentsData])

  const assignments: AssignmentDto[] = useMemo(() => {
    return assignmentsData?.rawData?.data || []
  }, [assignmentsData])

  // Prepare request data for the status matrix (use all students, not filtered)
  const statusMatrixRequest = useMemo(() => {
    if (allStudents.length === 0) return null

    return {
      studentIds: allStudents.map((s) => s.id),
      assignmentIds: assignments.length > 0 ? assignments.map((a) => a.id) : undefined
    }
  }, [allStudents, assignments])

  // Fetch the student assignment status matrix
  const {
    data: statusMatrixData,
    error: statusMatrixError,
    isError: isStatusMatrixError,
    isPending: isStatusMatrixPending
  }: {
    data: StudentAssignmentStatusMatrixResponseDto | undefined
    error: any
    isError: boolean
    isPending: boolean
  } = useStudentAssignmentStatusMatrix(
    [organization, classId, classTopicId || 0, statusMatrixRequest!],
    {
      enabled: !!organization && !!classId && !!classTopicId && !!statusMatrixRequest
    }
  )

  // Pre-compute status lookup for O(1) access
  const statusLookup = useMemo(() => {
    const lookup = new Map<string, string>()
    statusMatrixData?.statusMatrix?.forEach((item: any) => {
      lookup.set(`${item.studentId}-${item.assignmentId}`, item.status)
    })
    return lookup
  }, [statusMatrixData])

  const getOptimizedStatus = useCallback(
    (studentId: number, assignmentId: number) => {
      return statusLookup.get(`${studentId}-${assignmentId}`) || 'Not Started'
    },
    [statusLookup]
  )

  // Pre-compute all status counts for performance
  const allStatusCounts = useMemo(() => {
    const studentCounts = new Map<number, Record<string, number>>()
    const assignmentCounts = new Map<number, Record<string, number>>()

    allStudents.forEach((student) => {
      const studentStatusCounts: Record<string, number> = {}

      assignments.forEach((assignment) => {
        const status = getOptimizedStatus(student.id, assignment.id)
        studentStatusCounts[status] = (studentStatusCounts[status] || 0) + 1

        // Also track assignment counts
        if (!assignmentCounts.has(assignment.id)) {
          assignmentCounts.set(assignment.id, {})
        }
        const assignmentStatusCounts = assignmentCounts.get(assignment.id)!
        assignmentStatusCounts[status] = (assignmentStatusCounts[status] || 0) + 1
      })

      studentCounts.set(student.id, studentStatusCounts)
    })

    return { studentCounts, assignmentCounts }
  }, [allStudents, assignments, getOptimizedStatus])

  // Optimized search index for fast filtering
  const searchIndex = useMemo(() => {
    const index = new Map<number, string>()

    allStudents.forEach((student) => {
      const searchTerms = [
        student.firstName?.toLowerCase(),
        student.lastName?.toLowerCase(),
        student.id?.toString(),
        // Pre-compute all status terms for this student
        ...Object.keys(allStatusCounts.studentCounts.get(student.id) || {}).map((status) =>
          status.toLowerCase()
        )
      ]
        .filter(Boolean)
        .join(' ')

      index.set(student.id, searchTerms)
    })

    return index
  }, [allStudents, allStatusCounts])

  // Filtered and sorted students for display (client-side only)
  const students: SimpleUserDto[] = useMemo(() => {
    let filteredStudents = allStudents

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim()
      filteredStudents = allStudents.filter((student) => {
        const searchText = searchIndex.get(student.id) || ''
        return searchText.includes(query)
      })
    }

    // Apply sorting
    const sortedStudents = [...filteredStudents].sort((a, b) => {
      let aValue: string | number = ''
      let bValue: string | number = ''

      if (sortState.field === 'name') {
        aValue = `${a.firstName} ${a.lastName}`.toLowerCase()
        bValue = `${b.firstName} ${b.lastName}`.toLowerCase()
      } else if (sortState.field === 'coach') {
        aValue = (a.coachName || '').toLowerCase()
        bValue = (b.coachName || '').toLowerCase()
      } else if (sortState.field.startsWith('assignment-')) {
        // Extract assignment ID from sortField
        const assignmentIdString = sortState.field.replace('assignment-', '')
        const assignment = assignments.find(
          (assignment) => assignment.id.toString() === assignmentIdString
        )

        if (assignment) {
          const statusA = getOptimizedStatus(a.id, assignment.id)
          const statusB = getOptimizedStatus(b.id, assignment.id)

          // Define a sort order for assignment statuses
          const statusOrder: Record<string, number> = {
            'Not Started': 0,
            'Draft 1': 1,
            'Feedback 1': 2,
            'Draft 2': 3,
            'Feedback 2': 4,
            'Draft 3': 5,
            'Feedback 3': 6,
            Completed: 7,
            'To Be Published': 8,
            Published: 9,
            Plagiarized: 10
          }

          // Get numeric sort values, default to 999 for unknown statuses
          const orderA = statusOrder[statusA] ?? 999
          const orderB = statusOrder[statusB] ?? 999

          // If orders are different, use them for comparison
          if (orderA !== orderB) {
            aValue = orderA.toString().padStart(3, '0')
            bValue = orderB.toString().padStart(3, '0')
          } else {
            // If same status, sort by student name as secondary
            aValue =
              `${orderA.toString().padStart(3, '0')}-${a.firstName} ${a.lastName}`.toLowerCase()
            bValue =
              `${orderB.toString().padStart(3, '0')}-${b.firstName} ${b.lastName}`.toLowerCase()
          }
        }
      }

      // Compare values
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        const comparison = aValue.localeCompare(bValue)
        return sortState.direction === 'asc' ? comparison : -comparison
      }

      return 0
    })
    return sortedStudents
  }, [allStudents, searchQuery, searchIndex, sortState, assignments, getOptimizedStatus])

  // Calculate all unique statuses across all assignments and students
  const allUniqueStatuses = useMemo(() => {
    const statusSet = new Set<string>()

    // Method 1: Direct iteration like we do in individual assignment cells
    students.forEach((student) => {
      assignments.forEach((assignment) => {
        const status = getStatusForStudentAssignment(
          student,
          assignment,
          statusMatrixData?.statusMatrix || []
        )
        statusSet.add(status)
      })
    })

    // Method 2: Also collect from the actual status matrix data to ensure we don't miss anything
    if (statusMatrixData?.statusMatrix) {
      statusMatrixData.statusMatrix.forEach((statusItem) => {
        if (statusItem.status) {
          statusSet.add(statusItem.status)
        }
      })
    }

    // Convert Set to Array and sort by a custom order
    const allFoundStatuses = Array.from(statusSet)

    // Define the preferred order for status types (base names) - logical progression from start to finish
    const statusTypeOrder = [
      'Not Started',
      'Draft',
      'Feedback',
      'Completed',
      'Flagged',
      'Plagiarized'
    ]

    // Sort statuses based on their base type and then alphabetically within each type
    const sortedStatuses = allFoundStatuses.sort((a, b) => {
      // Extract base status type (remove numbers and spaces)
      const getBaseStatus = (status: string) => {
        const baseStatus = status.replace(/\s+\d+$/, '').trim()
        return baseStatus
      }

      const baseA = getBaseStatus(a)
      const baseB = getBaseStatus(b)

      // Get order index for base status types
      const orderA = statusTypeOrder.indexOf(baseA)
      const orderB = statusTypeOrder.indexOf(baseB)

      // If both statuses have known base types, sort by their order
      if (orderA !== -1 && orderB !== -1) {
        if (orderA !== orderB) return orderA - orderB
        // If same base type, sort alphabetically
        return a.localeCompare(b)
      }

      // If only one has a known base type, prioritize it
      if (orderA !== -1) return -1
      if (orderB !== -1) return 1

      // If neither has a known base type, sort alphabetically
      return a.localeCompare(b)
    })

    return sortedStatuses
  }, [students, assignments, statusMatrixData?.statusMatrix])

  // Loading states
  if (isStudentsPending || isAssignmentsPending || isStatusMatrixPending) {
    return <ViewLoadingTable />
  }

  // Error states
  if (isStudentsError) {
    return <ViewError error={studentsError} />
  }

  if (isAssignmentsError) {
    return <ViewError error={assignmentsError} />
  }

  if (isStatusMatrixError) {
    return <ViewError error={statusMatrixError} />
  }

  // Empty states
  if (allStudents.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="text-gray-500 text-lg font-medium mb-2">No students enrolled yet</div>
          <div className="text-gray-400 text-sm">
            Students will appear here once they are enrolled in this class
          </div>
        </div>
      </div>
    )
  }

  // Show message when search returns no results
  if (students.length === 0 && searchQuery.trim()) {
    return (
      <div
        className={
          isHeaderCollapsed ? 'fixed inset-0 z-50 bg-white' : `space-y-4 ${className || ''}`
        }
      >
        <div className={isHeaderCollapsed ? 'h-full flex flex-col' : 'bg-white rounded-lg shadow'}>
          <div className="px-3 sm:px-6 py-4 border-b border-gray-200 flex-shrink-0">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className={isHeaderCollapsed ? 'flex items-center gap-4' : ''}>
                <h3 className="text-base sm:text-lg font-medium text-gray-900">
                  Student Assignment Overview ({allStudents.length} students, {assignments.length}{' '}
                  assignments)
                </h3>
                {!isHeaderCollapsed && (
                  <p className="text-sm text-gray-500 mt-1">
                    Track assignment completion status for all students in this class topic
                  </p>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2 sm:gap-4 lg:gap-6">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Search:</span>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="Search..."
                      value={searchQuery}
                      onChange={handleSearchChange}
                      className="pl-10 pr-10 py-2 w-32 sm:w-48 lg:w-64 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                        title="Clear search"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600 hidden sm:inline">Headers:</span>
                  <Button
                    variant="outlined"
                    onClick={() => setIsVerticalHeaders(!isVerticalHeaders)}
                    className="flex items-center gap-2 text-sm px-3 py-2 sm:px-3 px-2"
                    title={
                      isVerticalHeaders
                        ? 'Switch to horizontal headers'
                        : 'Switch to vertical headers'
                    }
                  >
                    {isVerticalHeaders ? (
                      <>
                        <RotateCcw className="h-4 w-4" />
                        <span className="hidden sm:inline">Horizontal</span>
                      </>
                    ) : (
                      <>
                        <RotateCw className="h-4 w-4" />
                        <span className="hidden sm:inline">Vertical</span>
                      </>
                    )}
                  </Button>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600 hidden sm:inline">Sum Display:</span>
                  <Button
                    variant="outlined"
                    onClick={() => setShowSumWithText(!showSumWithText)}
                    className="flex items-center gap-2 text-sm px-3 py-2 sm:px-3 px-2"
                    title={showSumWithText ? 'Show sum only' : 'Show sum with text'}
                  >
                    {showSumWithText ? (
                      <>
                        <Type className="w-4 h-4" />
                        <span className="hidden sm:inline">Sum + Text</span>
                      </>
                    ) : (
                      <>
                        <Hash className="w-4 h-4" />
                        <span className="hidden sm:inline">Sum Only</span>
                      </>
                    )}
                  </Button>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600 hidden sm:inline">Zero Counts:</span>
                  <Button
                    variant="outlined"
                    onClick={() => setShowZeroSums(!showZeroSums)}
                    className="flex items-center gap-2 text-sm px-3 py-2 sm:px-3 px-2"
                    title={showZeroSums ? 'Hide zero counts' : 'Show zero counts'}
                  >
                    {showZeroSums ? (
                      <>
                        <Eye className="w-4 h-4" />
                        <span className="hidden sm:inline">Shown</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-4 h-4" />
                        <span className="hidden sm:inline">Hidden</span>
                      </>
                    )}
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600 hidden sm:inline">View:</span>
                  <Button
                    variant="outlined"
                    onClick={() => setIsHeaderCollapsed(!isHeaderCollapsed)}
                    className="flex items-center gap-2 text-sm px-3 py-2 sm:px-3 px-2"
                    title={isHeaderCollapsed ? 'Exit fullscreen' : 'Enter fullscreen'}
                  >
                    {isHeaderCollapsed ? (
                      <>
                        <Minimize2 className="h-4 w-4" />
                        <span className="hidden sm:inline">Exit Fullscreen</span>
                      </>
                    ) : (
                      <>
                        <Maximize2 className="h-4 w-4" />
                        <span className="hidden sm:inline">Fullscreen</span>
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <div
            className={
              isHeaderCollapsed
                ? 'flex-1 flex items-center justify-center'
                : 'flex items-center justify-center py-12'
            }
          >
            <div className="text-center">
              <p className="text-gray-500 text-lg">No students match your search.</p>
              <p className="text-gray-400 text-sm mt-2">
                Try adjusting your search terms or clear the search to see all students.
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (assignments.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="text-gray-500 text-lg font-medium mb-2">No assignments created yet</div>
          <div className="text-gray-400 text-sm">
            Assignments will appear here once they are created for this class topic
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className={isHeaderCollapsed ? 'fixed inset-0 z-50 bg-white' : `space-y-4 ${className || ''}`}
    >
      <div className={isHeaderCollapsed ? 'h-full flex flex-col' : 'bg-white rounded-lg shadow'}>
        <div className="px-3 sm:px-6 py-4 border-b border-gray-200 flex-shrink-0">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className={isHeaderCollapsed ? 'flex items-center gap-4' : ''}>
              <h3 className="text-base sm:text-lg font-medium text-gray-900">
                Student Assignment Overview ({students.length} students, {assignments.length}{' '}
                assignments)
              </h3>
              {!isHeaderCollapsed && (
                <p className="text-sm text-gray-500 mt-1">
                  Track assignment completion status for all students in this class topic
                </p>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-4 lg:gap-6">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Search:</span>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="pl-10 pr-10 py-2 w-32 sm:w-48 lg:w-64 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                      title="Clear search"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 hidden sm:inline">Headers:</span>
                <Button
                  variant="outlined"
                  onClick={() => setIsVerticalHeaders(!isVerticalHeaders)}
                  className="flex items-center gap-2 text-sm px-3 py-2 sm:px-3 px-2"
                  title={
                    isVerticalHeaders
                      ? 'Switch to horizontal headers'
                      : 'Switch to vertical headers'
                  }
                >
                  {isVerticalHeaders ? (
                    <>
                      <RotateCcw className="h-4 w-4" />
                      <span className="hidden sm:inline">Horizontal</span>
                    </>
                  ) : (
                    <>
                      <RotateCw className="h-4 w-4" />
                      <span className="hidden sm:inline">Vertical</span>
                    </>
                  )}
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 hidden sm:inline">Sum Display:</span>
                <Button
                  variant="outlined"
                  onClick={() => setShowSumWithText(!showSumWithText)}
                  className="flex items-center gap-2 text-sm px-3 py-2 sm:px-3 px-2"
                  title={showSumWithText ? 'Show sum only' : 'Show sum with text'}
                >
                  {showSumWithText ? (
                    <>
                      <Type className="w-4 h-4" />
                      <span className="hidden sm:inline">Sum + Text</span>
                    </>
                  ) : (
                    <>
                      <Hash className="w-4 h-4" />
                      <span className="hidden sm:inline">Sum Only</span>
                    </>
                  )}
                </Button>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 hidden sm:inline">Zero Counts:</span>
                <Button
                  variant="outlined"
                  onClick={() => setShowZeroSums(!showZeroSums)}
                  className="flex items-center gap-2 text-sm px-3 py-2 sm:px-3 px-2"
                  title={showZeroSums ? 'Hide zero counts' : 'Show zero counts'}
                >
                  {showZeroSums ? (
                    <>
                      <Eye className="w-4 h-4" />
                      <span className="hidden sm:inline">Shown</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-4 h-4" />
                      <span className="hidden sm:inline">Hidden</span>
                    </>
                  )}
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 hidden sm:inline">View:</span>
                <Button
                  variant="outlined"
                  onClick={() => setIsHeaderCollapsed(!isHeaderCollapsed)}
                  className="flex items-center gap-2 text-sm px-3 py-2 sm:px-3 px-2"
                  title={isHeaderCollapsed ? 'Exit fullscreen' : 'Enter fullscreen'}
                >
                  {isHeaderCollapsed ? (
                    <>
                      <Minimize2 className="h-4 w-4" />
                      <span className="hidden sm:inline">Exit Fullscreen</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="h-4 w-4" />
                      <span className="hidden sm:inline">Fullscreen</span>
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div
          className={
            isHeaderCollapsed
              ? 'flex-1 overflow-auto relative'
              : 'overflow-auto max-h-[70vh] relative'
          }
        >
          <table className="min-w-full divide-y divide-gray-200 border-separate">
            <thead className="bg-gray-50">
              <tr>
                <SortableHeader
                  field="name"
                  currentSortField={sortState.field}
                  currentSortDirection={sortState.direction}
                  onSort={handleSort}
                  className="sticky left-0 top-0 z-40 bg-gray-50 px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200"
                  resizable
                  colKey="col-student"
                  width={columnWidths['col-student']}
                  onResizeStart={startResize}
                >
                  Student
                </SortableHeader>
                <SortableHeader
                  field="coach"
                  currentSortField={sortState.field}
                  currentSortDirection={sortState.direction}
                  onSort={handleSort}
                  className="px-1 sm:px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  resizable
                  colKey="col-coach"
                  width={columnWidths['col-coach']}
                  onResizeStart={startResize}
                >
                  Coach
                </SortableHeader>
                {assignments.map((assignment) => (
                  <SortableHeader
                    key={assignment.id}
                    field={`assignment-${assignment.id}` as SortField}
                    currentSortField={sortState.field}
                    currentSortDirection={sortState.direction}
                    onSort={handleSort}
                    className={`px-2 sm:px-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider max-w-[120px] sm:max-w-[170px] border-l border-gray-200 relative overflow-visible ${
                      isVerticalHeaders ? 'pb-2 align-bottom' : 'py-3 align-middle'
                    }`}
                    style={
                      isVerticalHeaders ? { width: '80px', minWidth: '80px' } : { minWidth: '80px' }
                    }
                    title={`${assignment.assignmentName} (${assignment.assignmentType?.assignmentType || assignment.assignmentType?.code || 'Assignment'}) - Click to sort`}
                    resizable
                    colKey={`col-assignment-${assignment.id}`}
                    width={columnWidths[`col-assignment-${assignment.id}`]}
                    onResizeStart={startResize}
                  >
                    {isVerticalHeaders ? (
                      <div
                        className="h-[262px] flex items-end justify-start pl-2 sm:pl-4"
                        role="columnheader"
                        aria-label={`Assignment: ${assignment.assignmentName}`}
                      >
                        <div
                          className="whitespace-nowrap text-left ml-1"
                          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                        >
                          <div
                            className="font-semibold text-gray-900 normal-case text-sm leading-tight m-0"
                            title={assignment.assignmentName}
                          >
                            {assignment.assignmentName}
                          </div>
                          <div className="text-xs text-gray-400 normal-case leading-tight m-0">
                            {assignment.assignmentType?.assignmentType ||
                              assignment.assignmentType?.code ||
                              'Assignment'}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-left">
                        <div
                          className="font-semibold text-gray-900 normal-case text-sm leading-tight mb-1"
                          title={assignment.assignmentName}
                        >
                          {assignment.assignmentName}
                        </div>
                        <div className="text-xs text-gray-400 normal-case leading-tight">
                          {assignment.assignmentType?.assignmentType ||
                            assignment.assignmentType?.code ||
                            'Assignment'}
                        </div>
                      </div>
                    )}
                  </SortableHeader>
                ))}
                <th className="sticky top-0 z-20 bg-gray-50 px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider border-l border-gray-200">
                  Sum
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {students.map((student) => (
                <StudentRow
                  key={student.id}
                  student={student}
                  assignments={assignments}
                  organization={organization}
                  classId={classId}
                  classTopicId={classTopicId}
                  statusMatrix={statusMatrixData?.statusMatrix || []}
                  showSumWithText={showSumWithText}
                  onToggleSumDisplay={handleToggleSumDisplay}
                  isVerticalHeaders={isVerticalHeaders}
                  columnWidths={columnWidths}
                />
              ))}
              <SummaryRow
                students={students}
                assignments={assignments}
                organization={organization}
                classId={classId}
                classTopicId={classTopicId}
                statusMatrix={statusMatrixData?.statusMatrix || []}
                showSumWithText={showSumWithText}
                onToggleSumDisplay={handleToggleSumDisplay}
                isVerticalHeaders={isVerticalHeaders}
                allUniqueStatuses={allUniqueStatuses}
                showZeroSums={showZeroSums}
              />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

interface StudentRowProps {
  student: SimpleUserDto
  assignments: AssignmentDto[]
  organization: string
  classId: number
  classTopicId: number | null
  statusMatrix: any[]
  showSumWithText: boolean
  onToggleSumDisplay: () => void
  isVerticalHeaders: boolean
  columnWidths: Record<string, number>
}

const StudentRow: React.FC<StudentRowProps> = ({
  student,
  assignments,
  organization,
  classId,
  classTopicId,
  statusMatrix,
  showSumWithText,
  onToggleSumDisplay,
  isVerticalHeaders,
  columnWidths
}) => {
  return (
    <tr className="hover:bg-gray-50">
      <td
        className="sticky left-0 z-10 bg-white px-3 sm:px-6 py-2 sm:py-4 whitespace-nowrap border-r border-gray-200"
        style={{
          width: (columnWidths as any)?.['col-student'],
          minWidth: (columnWidths as any)?.['col-student']
        }}
      >
        <div>
          <StudentProfileDialog student={student}>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline cursor-pointer">
              {student.firstName} {student.lastName}
            </button>
          </StudentProfileDialog>
          <div className="text-sm text-gray-500">ID: {student.id}</div>
        </div>
      </td>
      <td
        className="px-1 sm:px-3 py-2 sm:py-4 whitespace-nowrap text-sm text-gray-500"
        style={{
          width: (columnWidths as any)?.['col-coach'],
          minWidth: (columnWidths as any)?.['col-coach']
        }}
      >
        {student.coachName || '-'}
      </td>
      {assignments.map((assignment) => (
        <AssignmentCell
          key={assignment.id}
          student={student}
          assignment={assignment}
          organization={organization}
          classId={classId}
          classTopicId={classTopicId}
          statusMatrix={statusMatrix}
          isVerticalHeaders={isVerticalHeaders}
          columnWidths={columnWidths}
        />
      ))}
      <StudentSumCell
        student={student}
        assignments={assignments}
        organization={organization}
        classId={classId}
        classTopicId={classTopicId}
        statusMatrix={statusMatrix}
        showSumWithText={showSumWithText}
        onToggleSumDisplay={onToggleSumDisplay}
      />
    </tr>
  )
}

interface AssignmentCellProps {
  student: SimpleUserDto
  assignment: AssignmentDto
  organization: string
  classId: number
  classTopicId: number | null
  statusMatrix: any[]
  isVerticalHeaders: boolean
  columnWidths: Record<string, number>
}

const AssignmentCell: React.FC<AssignmentCellProps> = React.memo(
  ({
    student,
    assignment,
    organization: _organization,
    classId: _classId,
    classTopicId: _classTopicId,
    statusMatrix,
    isVerticalHeaders,
    columnWidths
  }) => {
    const isAdmin = useIsAdmin()
    const status = getStatusForStudentAssignment(student, assignment, statusMatrix)
    // Always allow modal to open for admins, regardless of status
    const isClickable = isAdmin

    const badgeElement = (
      <Badge
        variant={getBadgeVariant(status)}
        size="table"
        className={isClickable ? 'hover:opacity-80 cursor-pointer' : ''}
      >
        {status}
      </Badge>
    )

    return (
      <td
        className="px-1 sm:px-3 py-2 sm:py-4 text-center border-l border-gray-200 align-middle"
        style={
          isVerticalHeaders
            ? { width: '120px' }
            : {
                width: (columnWidths as any)?.[`col-assignment-${assignment.id}`],
                minWidth: (columnWidths as any)?.[`col-assignment-${assignment.id}`]
              }
        }
        role="cell"
        aria-label={`Assignment ${assignment.assignmentName} for student ${student.firstName} ${student.lastName}: ${status}`}
      >
        {isClickable ? (
          <AdminAssignmentOverviewModal data={assignment} studentId={student.id}>
            {badgeElement}
          </AdminAssignmentOverviewModal>
        ) : (
          badgeElement
        )}
      </td>
    )
  }
)

AssignmentCell.displayName = 'AssignmentCell'

interface StudentSumCellProps {
  student: SimpleUserDto
  assignments: AssignmentDto[]
  organization: string
  classId: number
  classTopicId: number | null
  statusMatrix: any[]
  showSumWithText: boolean
  onToggleSumDisplay: () => void
}

const StudentSumCell: React.FC<StudentSumCellProps> = ({
  student,
  assignments,
  organization: _organization,
  classId: _classId,
  classTopicId: _classTopicId,
  statusMatrix,
  showSumWithText,
  onToggleSumDisplay
}) => {
  // Count the different status types for this student across all assignments
  const statusCounts: Record<string, number> = {}

  assignments.forEach((assignment) => {
    const status = getStatusForStudentAssignment(student, assignment, statusMatrix)
    statusCounts[status] = (statusCounts[status] || 0) + 1
  })

  return (
    <td className="px-3 py-4 text-left border-l border-gray-200 align-middle">
      <div className="flex flex-wrap gap-1 justify-start max-w-[140px]">
        {Object.entries(statusCounts)
          .filter(([, count]) => count > 0)
          .map(([status, count]) => (
            <Tooltip key={status}>
              <TooltipTrigger asChild>
                <Badge
                  variant={getBadgeVariant(status)}
                  size="table"
                  className="text-xs whitespace-nowrap cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={onToggleSumDisplay}
                >
                  {showSumWithText ? `${count} ${status}` : count}
                </Badge>
              </TooltipTrigger>
              <TooltipContent>
                <p>
                  {count} {status}
                </p>
              </TooltipContent>
            </Tooltip>
          ))}
      </div>
    </td>
  )
}

interface SummaryRowProps {
  students: SimpleUserDto[]
  assignments: AssignmentDto[]
  organization: string
  classId: number
  classTopicId: number | null
  statusMatrix: any[]
  showSumWithText: boolean
  onToggleSumDisplay: () => void
  isVerticalHeaders: boolean
  allUniqueStatuses: string[]
  showZeroSums: boolean
}

const SummaryRow: React.FC<SummaryRowProps> = ({
  students,
  assignments,
  organization,
  classId,
  classTopicId,
  statusMatrix,
  showSumWithText,
  onToggleSumDisplay,
  isVerticalHeaders,
  allUniqueStatuses,
  showZeroSums
}) => {
  return (
    <tr
      className="sticky bottom-0 bg-gray-50 border-t-2 border-gray-300 font-medium z-20"
      style={{ position: 'sticky', bottom: 0 }}
    >
      <td
        className="sticky left-0 z-30 bg-gray-50 px-3 sm:px-6 py-2 sm:py-4 whitespace-nowrap border-r border-gray-200"
        style={{ position: 'sticky', left: 0 }}
      >
        <div className="text-sm font-semibold text-gray-900">Sum ({students.length} students)</div>
      </td>
      <td className="px-1 sm:px-3 py-2 sm:py-4 whitespace-nowrap text-sm text-gray-500">-</td>
      {assignments.map((assignment) => (
        <AssignmentSummaryCell
          key={assignment.id}
          assignment={assignment}
          students={students}
          organization={organization}
          classId={classId}
          classTopicId={classTopicId}
          statusMatrix={statusMatrix}
          showSumWithText={showSumWithText}
          onToggleSumDisplay={onToggleSumDisplay}
          isVerticalHeaders={isVerticalHeaders}
          allUniqueStatuses={allUniqueStatuses}
          showZeroSums={showZeroSums}
        />
      ))}
      <td className="px-1 sm:px-3 py-2 sm:py-4 text-center border-l border-gray-200">
        <Badge variant="default" size="table" className="text-xs">
          Total: {students.length * assignments.length}
        </Badge>
      </td>
    </tr>
  )
}

interface AssignmentSummaryCellProps {
  assignment: AssignmentDto
  students: SimpleUserDto[]
  organization: string
  classId: number
  classTopicId: number | null
  statusMatrix: any[]
  showSumWithText: boolean
  onToggleSumDisplay: () => void
  isVerticalHeaders: boolean
  allUniqueStatuses: string[]
  showZeroSums: boolean
}

const AssignmentSummaryCell: React.FC<AssignmentSummaryCellProps> = ({
  assignment,
  students,
  organization: _organization,
  classId: _classId,
  classTopicId: _classTopicId,
  statusMatrix,
  showSumWithText,
  onToggleSumDisplay,
  isVerticalHeaders,
  allUniqueStatuses,
  showZeroSums
}) => {
  // Count the different status types for this assignment across all students
  const statusCounts: Record<string, number> = {}

  students.forEach((student) => {
    const status = getStatusForStudentAssignment(student, assignment, statusMatrix)
    statusCounts[status] = (statusCounts[status] || 0) + 1
  })

  return (
    <td
      className="px-1 sm:px-3 py-2 sm:py-4 text-left border-l border-gray-200 align-top"
      style={isVerticalHeaders ? { width: '80px' } : { minWidth: '80px' }}
    >
      <div className="flex flex-wrap gap-1 justify-start max-w-[140px]">
        {allUniqueStatuses.map((status) => {
          const count = statusCounts[status] || 0
          // Only show badge if count > 0 OR if showZeroSums is true
          if (count === 0 && !showZeroSums) {
            return null
          }
          return (
            <Tooltip key={status}>
              <TooltipTrigger asChild>
                <Badge
                  variant={getBadgeVariant(status)}
                  size="table"
                  className="text-xs whitespace-nowrap cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={onToggleSumDisplay}
                >
                  {showSumWithText ? `${count} ${status}` : count}
                </Badge>
              </TooltipTrigger>
              <TooltipContent>
                <p>
                  {count} {status}
                </p>
              </TooltipContent>
            </Tooltip>
          )
        })}
      </div>
    </td>
  )
}

interface StudentProfileDialogProps {
  student: SimpleUserDto
  children: React.ReactNode
}

const StudentProfileDialog: React.FC<StudentProfileDialogProps> = ({ student, children }) => {
  const { currentScope } = useScope()

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {student.firstName} {student.lastName} - Student Profile
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <strong>Student ID:</strong> {student.id}
            </div>
            <div>
              <strong>Email:</strong> {student.email}
            </div>
            <div>
              <strong>Coach:</strong> {student.coachName || 'Not assigned'}
            </div>
            <div>
              <strong>Status:</strong> Active
            </div>
          </div>
          <div className="flex gap-2 pt-4 border-t">
            <Link
              href={`${currentScope}${Routes.ADMIN_STUDENTS}/${slugify(`${student.firstName} ${student.lastName}`)}.${student.id}?${URL_PARAMS.STUDENT_ID}=${student.id}`}
              target="_blank"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-sm font-medium rounded-md hover:bg-blue-700 transition-colors border border-blue-600"
            >
              View Full Profile
            </Link>
            <Link
              href={`${currentScope}${Routes.ADMIN_STUDENTS}/${slugify(`${student.firstName} ${student.lastName}`)}.${student.id}?${URL_PARAMS.STUDENT_ID}=${student.id}&activeTab=assignments`}
              target="_blank"
              className="inline-flex items-center px-4 py-2 bg-green-600 text-sm font-medium rounded-md hover:bg-green-700 transition-colors border border-green-600"
            >
              View Assignments
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
