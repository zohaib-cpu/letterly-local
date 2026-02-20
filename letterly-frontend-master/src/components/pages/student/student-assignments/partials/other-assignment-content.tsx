'use client'

import React, { useRef, useState } from 'react'
import { AssignmentDto, DocumentDto } from '@/services/LetterlyApi'
import { Button } from '@/components/ui/button'
import { useSubmitCreateNewSubmission } from '@/components/common/student-assignments-dialogs/hooks/useSubmitCreateNewSubmission'
import { useScope } from '@/hooks/useScope'
import { AssignmentDetails } from './assignment-details'
import { AssignmentInstructions } from './assignment-instructions'
import { AssignmentReadingMaterials } from './assignment-reading-materials'

interface OtherAssignmentContentProps {
  assignment: AssignmentDto
  documents: DocumentDto[]
  classDocuments: DocumentDto[]
  classTopicDocuments: DocumentDto[]
  /**
   * Modal component to render when "Begin" button is clicked
   * Should accept: data, triggerButton, canOpen, initialStep props
   */
  ModalComponent: React.ComponentType<{
    data: AssignmentDto
    triggerButton?: React.ReactNode
    canOpen?: boolean
    initialStep?: number
  }>
}

/**
 * Shared content component for assignment pages (Essay, Worksheet, Recording)
 * Displays assignment details, instructions, reading materials, and start button
 */
export const OtherAssignmentContent: React.FC<OtherAssignmentContentProps> = ({
  assignment,
  documents,
  classDocuments,
  classTopicDocuments,
  ModalComponent
}) => {
  const startButtonRef = useRef<HTMLButtonElement>(null)
  const [modalKey, setModalKey] = useState(0)
  const { isAdminScope, isLetterlyAdministratorScope, isSuperAdministratorScope } = useScope()
  const isAnyAdmin = isAdminScope || isLetterlyAdministratorScope || isSuperAdministratorScope

  // Determine button text: "New Draft" if no existing submission, "Begin" otherwise
  const { latestSubmission } = assignment?.assignmentStatus || {}
  const shouldCreateNewSubmission = !latestSubmission
  const buttonText = shouldCreateNewSubmission ? 'New Draft' : 'Begin'

  const classId = assignment?.class?.id || assignment?.classTopic?.class?.id || 0
  const classTopicId = assignment?.classTopic?.id || 0
  const newDraft = useSubmitCreateNewSubmission(assignment.id, classTopicId, classId)

  const handleBegin = async () => {
    // If we need to create a new submission and user is not admin, create it first
    if (shouldCreateNewSubmission && !isAnyAdmin) {
      await newDraft.handleCreateDraft()
    }

    // Force re-render of modal with task step (step 1) by changing key
    setModalKey((prev) => prev + 1)

    // Small delay to ensure state updates, then trigger the modal at task step
    setTimeout(() => {
      if (startButtonRef.current) {
        startButtonRef.current.click()
      }
    }, 0)
  }

  return (
    <div className="space-y-6">
      {/* Assignment Details */}
      <AssignmentDetails assignment={assignment} />

      {/* Assignment Instructions - Collapsible Accordion */}
      <AssignmentInstructions assignment={assignment} displayStyle="accordion" />

      {/* Reading Materials */}
      <AssignmentReadingMaterials
        documents={documents}
        classDocuments={classDocuments}
        classTopicDocuments={classTopicDocuments}
        useCard={true}
      />

      {/* Start Button (matching introduction step) */}
      <div className="mt-6 flex justify-end space-x-2">
        <Button onClick={handleBegin} disabled={newDraft.createNewDraft.isPending}>
          {buttonText}
        </Button>
      </div>

      {/* Hidden trigger button for modal - opens at task step (step 1) */}
      <div className="hidden" key={modalKey}>
        <ModalComponent
          data={assignment}
          triggerButton={<button ref={startButtonRef} type="button" />}
          canOpen={true}
          initialStep={1}
        />
      </div>
    </div>
  )
}
