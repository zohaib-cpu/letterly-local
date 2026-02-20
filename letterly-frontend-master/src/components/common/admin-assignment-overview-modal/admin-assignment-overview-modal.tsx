'use client'

import React from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogClose
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { AssignmentDto } from '@/services/LetterlyApi'
import { useIsAdmin } from '@/hooks/useIsAdmin'
import { AdminAssignmentOverviewContent } from './admin-assignment-overview-content'
import { AdminAssignmentOverviewErrorBoundary } from './error-boundary'
import { DebugProvider } from './debug-context'

interface AdminAssignmentOverviewModalProps {
  data: AssignmentDto | null | undefined
  children: React.ReactNode
  studentId?: string | number
}

const ModalFooter: React.FC = () => {
  return (
    <div
      className="border-t border-border p-2 flex justify-end gap-2 shrink-0"
      data-testid="admin-modal-footer"
    >
      <DialogClose asChild>
        <Button variant="outlined" data-testid="admin-modal-close-button">
          Close
        </Button>
      </DialogClose>
    </div>
  )
}

export const AdminAssignmentOverviewModal: React.FC<AdminAssignmentOverviewModalProps> = ({
  data,
  children,
  studentId
}) => {
  const isAdmin = useIsAdmin()
  const [studentName, setStudentName] = React.useState<string | undefined>()

  // Don't render modal if assignment data is missing
  if (!data || !data.id) {
    return <>{children}</>
  }

  // Responsive modal sizing classes - up to 800px wider than default when space allows
  const modalClasses = [
    // Width: Aggressive use of available space with graceful fallbacks
    'w-[95vw]',
    'sm:w-[92vw]',
    'md:w-[88vw]',
    'lg:w-[min(calc(100vw-4rem),calc(64rem+800px))]', // 1024px + 800px = 1824px when space allows
    'xl:w-[min(calc(100vw-4rem),calc(64rem+800px))]', // Up to 1824px max, but fit available space
    '2xl:w-[calc(64rem+800px)]', // On very large screens, use full 1824px
    'max-w-[calc(100vw-2rem)]', // Always respect viewport boundaries

    // Height: More aggressive use of vertical space with wider modals
    'h-[88vh]',
    'sm:h-[min(calc(88vh+50px),calc(100vh-4rem))]',
    'md:h-[min(calc(90vh),calc(100vh-3rem))]',
    'lg:h-[min(calc(92vh),calc(100vh-2rem))]',
    'xl:h-[min(calc(94vh),calc(100vh-2rem))]',
    'max-h-[calc(100vh-2rem)]',

    // Layout
    'flex flex-col p-0 overflow-hidden'
  ].join(' ')

  // If user is not admin, don't render the modal
  if (!isAdmin) {
    return (
      <div
        className="flex items-center justify-center p-4 text-sm text-red-600"
        data-testid="admin-modal-access-denied"
      >
        Access denied: Admin privileges required
      </div>
    )
  }

  return (
    <Dialog data-testid="admin-assignment-overview-modal">
      <DialogTrigger asChild data-testid="admin-modal-trigger">
        {children}
      </DialogTrigger>
      <DialogContent
        className={modalClasses}
        style={{
          resize: 'both',
          minWidth: '800px',
          minHeight: '600px',
          maxWidth: 'min(calc(64rem + 800px), calc(100vw - 2rem))', // Up to 1824px or viewport limit
          maxHeight: 'calc(100vh - 2rem)'
        }}
        data-testid="admin-modal-content"
      >
        <DialogHeader className="shrink-0" data-testid="admin-modal-header">
          <DialogTitle className="text-lg" data-testid="admin-modal-title">
            {data?.assignmentName || 'Unnamed Assignment'}
            {studentName && (
              <span
                className="ml-2 text-sm font-normal text-muted-foreground"
                data-testid="admin-modal-student-name"
              >
                • {studentName}
              </span>
            )}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Assignment overview with status, details, and submission information
            {studentName && ` for ${studentName}`}
          </DialogDescription>
        </DialogHeader>
        <div
          className="flex-1 overflow-y-auto overflow-x-hidden"
          data-testid="admin-modal-content-area"
        >
          <AdminAssignmentOverviewErrorBoundary isAdmin={isAdmin}>
            <DebugProvider>
              <AdminAssignmentOverviewContent
                assignmentId={data.id.toString()}
                studentId={studentId}
                onStudentName={setStudentName}
              />
            </DebugProvider>
          </AdminAssignmentOverviewErrorBoundary>
        </div>
        <ModalFooter />
      </DialogContent>
    </Dialog>
  )
}
