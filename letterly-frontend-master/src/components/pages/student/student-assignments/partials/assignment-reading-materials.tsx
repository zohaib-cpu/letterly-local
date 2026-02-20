'use client'

import React from 'react'
import { DocumentDto } from '@/services/LetterlyApi'
import ReadingMaterials from '@/components/common/form/dialog-form/partials/reading-materials'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'

interface AssignmentReadingMaterialsProps {
  documents: DocumentDto[]
  classDocuments: DocumentDto[]
  classTopicDocuments: DocumentDto[]
  /**
   * Optional filter function to exclude certain documents (e.g., video documents)
   */
  filterDocuments?: (doc: DocumentDto) => boolean
  /**
   * Whether to wrap materials in a Card component
   */
  useCard?: boolean
}

/**
 * Shared component for displaying reading materials (assignment, class, and lesson materials)
 */
export const AssignmentReadingMaterials: React.FC<AssignmentReadingMaterialsProps> = ({
  documents,
  classDocuments,
  classTopicDocuments,
  filterDocuments,
  useCard = false
}) => {
  // Apply filter if provided
  const filteredDocuments = filterDocuments ? documents.filter(filterDocuments) : documents

  const hasMaterials =
    filteredDocuments.length > 0 || classDocuments.length > 0 || classTopicDocuments.length > 0

  if (!hasMaterials) {
    return null
  }

  return (
    <div className="space-y-6">
      {/* Assignment materials */}
      {filteredDocuments.length > 0 && (
        <Accordion
          type="single"
          collapsible
          defaultValue="assignment-materials"
          className="w-full rounded-md border bg-white"
        >
          <AccordionItem value="assignment-materials" className="px-6 py-4">
            <AccordionTrigger className="text-lg font-semibold text-left py-0 hover:no-underline">
              Assignment Materials
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <ReadingMaterials documents={filteredDocuments} />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      )}

      {/* Class and lesson materials */}
      {(classDocuments.length > 0 || classTopicDocuments.length > 0) && (
        <Accordion
          type="single"
          collapsible
          defaultValue="class-lesson-materials"
          className="w-full rounded-md border bg-white"
        >
          <AccordionItem value="class-lesson-materials" className="px-6 py-4">
            <AccordionTrigger className="text-lg font-semibold text-left py-0 hover:no-underline">
              Class & Lesson Materials
            </AccordionTrigger>
            <AccordionContent className="pt-4 space-y-3">
              {classDocuments.length > 0 && (
                <ReadingMaterials documents={classDocuments} title="Class materials:" />
              )}
              {classTopicDocuments.length > 0 && (
                <ReadingMaterials documents={classTopicDocuments} title="Lesson materials:" />
              )}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      )}
    </div>
  )
}
