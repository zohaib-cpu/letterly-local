'use client'

import React from 'react'
import { AssignmentDto, DocumentDto } from '@/services/LetterlyApi'
import { AssignmentReadingMaterials } from './assignment-reading-materials'

interface LessonAssignmentContentProps {
  assignment: AssignmentDto
  documents: DocumentDto[]
  classDocuments: DocumentDto[]
  classTopicDocuments: DocumentDto[]
}

export const LessonAssignmentContent: React.FC<LessonAssignmentContentProps> = ({
  assignment,
  documents,
  classDocuments,
  classTopicDocuments
}) => {
  // Filter out video documents from regular documents list (video is shown separately)
  const filterVideoDocuments = (doc: DocumentDto) => !doc.muxVideo?.id

  return (
    <div className="space-y-6">
      {/* Reading Materials - Filter out video documents */}
      <AssignmentReadingMaterials
        documents={documents}
        classDocuments={classDocuments}
        classTopicDocuments={classTopicDocuments}
        filterDocuments={filterVideoDocuments}
        useCard={false}
      />
    </div>
  )
}
