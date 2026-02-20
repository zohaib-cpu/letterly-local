'use client'

import React from 'react'
import { AssignmentDto } from '@/services/LetterlyApi'
import { RichTextDisplay } from '@/components/common/rich-text-display/rich-text-display'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'

interface AssignmentInstructionsProps {
  assignment: AssignmentDto
  /**
   * Display style: 'scroll' for ScrollArea (default) or 'accordion' for collapsible
   */
  displayStyle?: 'scroll' | 'accordion'
}

/**
 * Shared component for displaying assignment instructions
 * Supports both ScrollArea and Accordion display styles
 */
export const AssignmentInstructions: React.FC<AssignmentInstructionsProps> = ({
  assignment,
  displayStyle = 'scroll'
}) => {
  // Check if content exists (not null, undefined, or empty/whitespace string)
  const hasInstructions =
    assignment?.assignmentInstructions &&
    typeof assignment.assignmentInstructions === 'string' &&
    assignment.assignmentInstructions.trim().length > 0

  if (!hasInstructions) {
    return null
  }

  if (displayStyle === 'accordion') {
    return (
      <Accordion
        type="single"
        collapsible
        defaultValue="instructions"
        className="w-full rounded-md border bg-white"
      >
        <AccordionItem value="instructions" className="px-6 py-4">
          <AccordionTrigger className="text-lg font-semibold text-left py-0 hover:no-underline">
            Assignment Instructions
          </AccordionTrigger>
          <AccordionContent className="pt-4">
            <div className="prose prose-sm max-w-none">
              <RichTextDisplay content={assignment.assignmentInstructions} />
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    )
  }

  // Default: scroll style
  return (
    <div className="space-y-4">
      <ScrollArea className="h-[200px] w-full rounded-md border p-4 bg-white">
        <div className="space-y-4 sm:space-y-6">
          <RichTextDisplay content={assignment.assignmentInstructions} className="text-sm" />
        </div>
      </ScrollArea>
    </div>
  )
}
