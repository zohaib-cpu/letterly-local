import React, { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { ChevronDown, Plus } from 'lucide-react'
import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import { ASSIGNMENT_STEPS } from '@/components/common/admin-assignment-dialog/steps'
import { useOrganization } from '@/hooks/useOrganization'
import { useFilters } from '@/services/query/useFilters'
import { ViewError } from '@/components/common/view-error/view-error'
import { ClassDto, ClassTopicDto } from '@/services/LetterlyApi'
// cleaned unused imports

interface AddAssignmentDropdownProps {
  classData: ClassDto
  classTopicData: ClassTopicDto
  buttonLabel?: string
  buttonClassName?: string
  renderAsText?: boolean
}

type AssignmentType = { id: number; label: string; value: number }

export const AddAssignmentDropdown: React.FC<AddAssignmentDropdownProps> = ({
  classData,
  classTopicData,
  buttonLabel = 'Assignment',
  buttonClassName,
  renderAsText = false
}) => {
  const { organization } = useOrganization()
  const { data: filtersData, isPending, isError, error } = useFilters([{ organization }])
  const [, setSelectedType] = useState<AssignmentType | null>(null)
  const triggerRefs = useRef<{ [key: number]: HTMLButtonElement | null }>({})

  if (isError) {
    return <ViewError error={error} />
  }

  if (isPending) {
    return (
      <Button disabled className={buttonClassName}>
        <Plus className="h-4 w-4 mr-2" />
        {buttonLabel}
        <ChevronDown className="h-4 w-4 ml-2" />
      </Button>
    )
  }

  const assignmentTypes = filtersData?.assignmentTypeSelectOptions || []

  // If no assignment types available, show simple dialog with just class pre-selected
  if (assignmentTypes.length === 0) {
    return (
      <DialogFormProvider
        steps={ASSIGNMENT_STEPS({ isEdit: false })}
        header="Add new assignment"
        triggerButton={
          <Button className={buttonClassName}>
            <Plus className="h-4 w-4 mr-2" />
            {buttonLabel}
          </Button>
        }
        initialDialogData={
          {
            classTopic: { class: classData }
          } as any
        }
      />
    )
  }

  const handleTypeSelection = (type: AssignmentType) => {
    setSelectedType(type)
    // Trigger the dialog by clicking the hidden button
    setTimeout(() => {
      triggerRefs.current[type.id]?.click()
    }, 0)
  }

  const triggerElement = renderAsText ? (
    <button
      type="button"
      className={`flex items-center gap-1 text-sm font-bold text-primary hover:text-primary/80 cursor-pointer ${buttonClassName || ''}`}
    >
      <Plus className="h-4 w-4" />
      {buttonLabel}
      <ChevronDown className="h-4 w-4" />
    </button>
  ) : (
    <Button className={buttonClassName}>
      <Plus className="h-4 w-4 mr-2" />
      {buttonLabel}
      <ChevronDown className="h-4 w-4 ml-2" />
    </Button>
  )

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>{triggerElement}</DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          {assignmentTypes.map((type: AssignmentType) => (
            <DropdownMenuItem
              key={type.id}
              className="justify-end cursor-pointer"
              onClick={() => handleTypeSelection(type)}
            >
              <div className="w-full text-right">{type.label}</div>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Hidden dialog triggers for each assignment type */}
      {assignmentTypes.map((type: AssignmentType) => {
        // Generate header based on assignment type
        const getHeader = (label: string): string => {
          const normalizedLabel = label.toLowerCase()
          if (normalizedLabel === 'worksheet') {
            return 'Add New Worksheet'
          }
          if (normalizedLabel === 'essay') {
            return 'Add New Essay'
          }
          if (normalizedLabel === 'lesson') {
            return 'Add New Lesson'
          }
          if (normalizedLabel === 'recording' || normalizedLabel === 'video') {
            return 'Add New Recording'
          }
          // For other types, use the format "Add New [Type]"
          return `Add New ${label}`
        }

        return (
          <DialogFormProvider
            key={type.id}
            steps={ASSIGNMENT_STEPS({ isEdit: false })}
            header={getHeader(type.label)}
            triggerButton={
              <button
                ref={(el) => {
                  triggerRefs.current[type.id] = el
                }}
                style={{ display: 'none' }}
                aria-hidden="true"
              />
            }
            initialDialogData={
              {
                classTopic: classTopicData,
                assignmentType: {
                  id: type.id,
                  assignmentType: type.label,
                  code: '',
                  requireSubmission: true
                }
              } as any
            }
          />
        )
      })}
    </>
  )
}
