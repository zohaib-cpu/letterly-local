'use client'

import React, { createContext, useContext, useState, useCallback, useRef } from 'react'

interface HighlightedAssignment {
  id: number
  highlightedAt: number
}

interface HighlightedAssignmentsContextType {
  highlightedAssignments: HighlightedAssignment[]
  highlightAssignment: (assignmentId: number) => void
  isAssignmentHighlighted: (assignmentId: number) => boolean
  removeHighlight: (assignmentId: number) => void
}

const HighlightedAssignmentsContext = createContext<HighlightedAssignmentsContextType | undefined>(
  undefined
)

const HIGHLIGHT_DURATION = 7000 // 7 seconds

export const HighlightedAssignmentsProvider: React.FC<{ children: React.ReactNode }> = ({
  children
}) => {
  const [highlightedAssignments, setHighlightedAssignments] = useState<HighlightedAssignment[]>([])
  const timeoutsRef = useRef<Map<number, NodeJS.Timeout>>(new Map())

  const removeHighlight = useCallback((assignmentId: number) => {
    setHighlightedAssignments((prev) => prev.filter((item) => item.id !== assignmentId))

    // Clear the timeout if it exists
    const timeout = timeoutsRef.current.get(assignmentId)
    if (timeout) {
      clearTimeout(timeout)
      timeoutsRef.current.delete(assignmentId)
    }
  }, [])

  const highlightAssignment = useCallback(
    (assignmentId: number) => {
      // Remove any existing highlight for this assignment
      removeHighlight(assignmentId)

      // Add the new highlight
      const highlightedAssignment: HighlightedAssignment = {
        id: assignmentId,
        highlightedAt: Date.now()
      }

      setHighlightedAssignments((prev) => [...prev, highlightedAssignment])

      // Set timeout to remove highlight after 7 seconds
      const timeout = setTimeout(() => {
        removeHighlight(assignmentId)
      }, HIGHLIGHT_DURATION)

      timeoutsRef.current.set(assignmentId, timeout)
    },
    [removeHighlight]
  )

  const isAssignmentHighlighted = useCallback(
    (assignmentId: number) => {
      return highlightedAssignments.some((item) => item.id === assignmentId)
    },
    [highlightedAssignments]
  )

  const contextValue: HighlightedAssignmentsContextType = {
    highlightedAssignments,
    highlightAssignment,
    isAssignmentHighlighted,
    removeHighlight
  }

  return (
    <HighlightedAssignmentsContext.Provider value={contextValue}>
      {children}
    </HighlightedAssignmentsContext.Provider>
  )
}

export const useHighlightedAssignments = (): HighlightedAssignmentsContextType => {
  const context = useContext(HighlightedAssignmentsContext)
  if (!context) {
    return {
      highlightedAssignments: [],
      highlightAssignment: () => {},
      isAssignmentHighlighted: () => false,
      removeHighlight: () => {}
    }
  }
  return context
}
