import DialogFormProvider from '../form/dialog-form/dialog-form'

import React, { useRef, useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { AssignmentDto } from '@/services/LetterlyApi'
import { ASSIGNMENT_STEPS } from './steps'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { URL_PARAMS } from '@/data/url-params'
import { UrlParam } from '@/utils/url-param-helper'
import { useAssignmentById } from '@/services/query/useAssignmentById'
import { useOrganization } from '@/hooks/useOrganization'

export const EditAssignment: React.FC<{
  data: AssignmentDto
  triggerButton?: React.ReactNode
  extraParam?: UrlParam[]
}> = (props) => {
  const { data, extraParam = [], triggerButton } = props
  const { organization } = useOrganization()
  const [shouldFetch, setShouldFetch] = useState(false)
  const [fullAssignmentData, setFullAssignmentData] = useState<AssignmentDto | null>(null)
  const initializedRef = useRef(false)
  const [dialogClosedKey, setDialogClosedKey] = useState(0)

  const params = [
    {
      name: URL_PARAMS.ASSIGNMENT_ID,
      value: `${data.id}`
    },
    ...extraParam
  ]

  // Fetch full assignment data when dialog should open
  const {
    data: assignmentDetails,
    isFetching,
    isError,
    isSuccess
  } = useAssignmentById([String(data.id), organization], {
    enabled: shouldFetch,
    refetchOnMount: 'always'
  })

  useEffect(() => {
    // Only hydrate dialog data when this action explicitly initiated a fetch
    // and the network fetching has completed (avoid using stale cache snapshot)
    if (
      shouldFetch &&
      isSuccess &&
      !isFetching &&
      (assignmentDetails as any)?.rawData &&
      !initializedRef.current
    ) {
      setFullAssignmentData((assignmentDetails as any).rawData)
      initializedRef.current = true
      setShouldFetch(false)
    }
  }, [shouldFetch, isSuccess, isFetching, assignmentDetails])

  useEffect(() => {
    if (isError) {
      // Reset the fetch state on error so user can try again
      setShouldFetch(false)
    }
  }, [isError])

  const handleOpenDialog = () => {
    // Start fetching assignment data
    setShouldFetch(true)
  }

  // If a custom trigger button is provided, intercept the click to prefetch first
  if (triggerButton) {
    const enhancedTrigger = React.isValidElement(triggerButton) ? (
      React.cloneElement(triggerButton as React.ReactElement<any>, {
        onClick: (e: React.MouseEvent) => {
          e.preventDefault()
          e.stopPropagation()
          if (!isFetching) {
            setShouldFetch(true)
          }
        },
        disabled: isFetching || ((triggerButton as any)?.props?.disabled ?? false)
      })
    ) : (
      <button type="button" onClick={() => setShouldFetch(true)}>
        {triggerButton}
      </button>
    )

    return (
      <>
        <span className="relative inline-flex" aria-busy={isFetching} aria-live="polite">
          {enhancedTrigger}
          {isFetching && (
            <span className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
              <span className="rounded-full bg-white/70 p-1">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
              </span>
            </span>
          )}
        </span>
        {fullAssignmentData && (
          <DialogFormProvider
            key={`edit-assignment-${data.id}-${dialogClosedKey}`}
            steps={ASSIGNMENT_STEPS({ isEdit: true })}
            header={`Edit '${fullAssignmentData.assignmentName}' assignment`}
            openWithoutClosing
            withTrigger={false}
            initialDialogData={{
              ...fullAssignmentData
            }}
            params={params}
            onClosed={() => {
              setDialogClosedKey((v) => v + 1)
              setFullAssignmentData(null)
              initializedRef.current = false
              setShouldFetch(false)
            }}
          />
        )}
      </>
    )
  }

  // For dropdown menu items, use manual state control
  return (
    <>
      <DropdownMenuItem
        onSelect={(e) => e.preventDefault()}
        onClick={handleOpenDialog}
        className="cursor-pointer"
        disabled={isFetching}
      >
        {isFetching ? 'Loading...' : isError ? 'Error - Try Again' : 'Edit details'}
      </DropdownMenuItem>

      {fullAssignmentData && (
        <DialogFormProvider
          key={`edit-assignment-${data.id}-${dialogClosedKey}`}
          steps={ASSIGNMENT_STEPS({ isEdit: true })}
          header={`Edit '${fullAssignmentData.assignmentName}' assignment`}
          openWithoutClosing
          withTrigger={false}
          initialDialogData={{
            ...fullAssignmentData
          }}
          params={params}
          onClosed={() => {
            // Force a remount next time so no lingering open state remains
            setDialogClosedKey((v) => v + 1)
            // Clear dialog data and reset fetch lifecycle so menu behaves normally
            setFullAssignmentData(null)
            initializedRef.current = false
            setShouldFetch(false)
          }}
        />
      )}
    </>
  )
}
