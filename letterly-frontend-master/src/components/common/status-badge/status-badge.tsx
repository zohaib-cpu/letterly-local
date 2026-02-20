import React, { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from '@/components/ui/dialog'
import { AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface StatusBadgeProps {
  userLinkStatusId?: number // Primary: 1-5 (ACTIVE, INACTIVE, SUSPENDED, PENDING, INVITED)
  fallbackActive?: boolean // Fallback: boolean user.active field
  enrollmentCount?: number // Optional: show enrollment count
  showConsistencyWarning?: boolean
  className?: string
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  userLinkStatusId,
  fallbackActive,
  enrollmentCount,
  showConsistencyWarning = true,
  className = 'px-2'
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Status constants matching backend USER_LINK_STATUS enum
  const STATUS_TYPES = {
    ACTIVE: 1,
    INACTIVE: 2,
    SUSPENDED: 3,
    PENDING: 4,
    INVITED: 5
  } as const

  // Get status display information
  const getStatusDisplay = (statusId?: number, fallback?: boolean) => {
    // Use userLinkStatusId if available, otherwise derive from fallbackActive
    const effectiveStatusId = statusId || (fallback ? STATUS_TYPES.ACTIVE : STATUS_TYPES.INACTIVE)

    switch (effectiveStatusId) {
      case STATUS_TYPES.ACTIVE:
        return { text: 'Active', variant: 'published' as const, isActive: true }
      case STATUS_TYPES.INACTIVE:
        return { text: 'Inactive', variant: 'closed' as const, isActive: false }
      case STATUS_TYPES.SUSPENDED:
        return { text: 'Suspended', variant: 'destructive' as const, isActive: false }
      case STATUS_TYPES.PENDING:
        return { text: 'Pending', variant: 'warning' as const, isActive: false }
      case STATUS_TYPES.INVITED:
        return { text: 'Invited', variant: 'secondary' as const, isActive: false }
      default:
        return { text: 'Unknown', variant: 'secondary' as const, isActive: false }
    }
  }

  const statusDisplay = getStatusDisplay(userLinkStatusId, fallbackActive)

  // Check for consistency between primary status and fallback
  const isConsistent =
    !fallbackActive ||
    !userLinkStatusId ||
    (fallbackActive && statusDisplay.isActive) ||
    (!fallbackActive && !statusDisplay.isActive)

  const getInconsistencyType = () => {
    if (fallbackActive && !statusDisplay.isActive) {
      return `Student with active flag showing as "${statusDisplay.text}" in user status`
    } else if (!fallbackActive && statusDisplay.isActive) {
      return `Student with inactive flag showing as "${statusDisplay.text}" in user status`
    } else if (fallbackActive && !userLinkStatusId) {
      return 'Student with active flag but missing detailed user status'
    }
    return 'Status data inconsistency'
  }

  return (
    <>
      <div className="flex items-center gap-2">
        <div className="flex flex-col gap-1">
          <Badge variant={statusDisplay.variant} className={className}>
            {statusDisplay.text}
          </Badge>
          {enrollmentCount !== undefined && (
            <div className="text-xs text-gray-500">
              {enrollmentCount} enrollment{enrollmentCount !== 1 ? 's' : ''}
            </div>
          )}
        </div>
        {showConsistencyWarning && !isConsistent && (
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 p-0 hover:bg-red-50"
            onClick={() => setIsModalOpen(true)}
            title="Click to learn about this data inconsistency"
          >
            <Badge variant="destructive" className="px-1 text-xs cursor-pointer">
              ⚠️
            </Badge>
          </Button>
        )}
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600">
              <AlertTriangle className="h-5 w-5" />
              Status Data Inconsistency Detected
            </DialogTitle>
            <DialogDescription className="text-left">
              This student has conflicting status information that should be investigated.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="bg-red-50 p-4 rounded-lg border border-red-200">
              <h4 className="font-semibold text-red-800 mb-2">Current Issue:</h4>
              <p className="text-red-700">
                <strong>{getInconsistencyType()}</strong>
              </p>
              <p className="text-sm text-red-600 mt-1">
                User Active Flag: <strong>{fallbackActive ? 'Active' : 'Inactive'}</strong> | User
                Status: <strong>{statusDisplay.text}</strong>
                {enrollmentCount !== undefined && (
                  <span>
                    {' '}
                    | Enrollments: <strong>{enrollmentCount}</strong>
                  </span>
                )}
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">What This Means:</h4>
                <ul className="text-sm text-gray-600 space-y-1 ml-4 list-disc">
                  <li>
                    The student&apos;s user active flag doesn&apos;t match their detailed user
                    status
                  </li>
                  <li>This is a data integrity issue that may affect student access to classes</li>
                  <li>
                    The system uses both the boolean active flag and detailed status for user access
                    control
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Common Causes:</h4>
                <ul className="text-sm text-gray-600 space-y-1 ml-4 list-disc">
                  <li>Manual database changes outside the normal system flow</li>
                  <li>System updates that didn&apos;t complete properly across all records</li>
                  <li>Bulk operations with race conditions</li>
                  <li>Legacy data from older system versions</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Recommended Actions:</h4>
                <ul className="text-sm text-gray-600 space-y-1 ml-4 list-disc">
                  <li>Check if the student can log in and access their classes normally</li>
                  <li>Review recent status changes, class enrollments, or bulk operations</li>
                  <li>Contact technical support if the student is experiencing access issues</li>
                  <li>Document when you first noticed this warning for tracking</li>
                </ul>
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t">
              <Button onClick={() => setIsModalOpen(false)} className="px-6">
                Got It
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
