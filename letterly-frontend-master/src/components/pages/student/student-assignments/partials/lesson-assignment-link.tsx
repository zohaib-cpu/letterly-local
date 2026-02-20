'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useOrganization } from '@/hooks/useOrganization'

interface LessonAssignmentLinkProps {
  assignmentId: number
  assignmentName: string
}

export const LessonAssignmentLink: React.FC<LessonAssignmentLinkProps> = ({
  assignmentId,
  assignmentName
}) => {
  const { organization } = useOrganization()

  return (
    <Link href={`/${organization}/student/assignments/lesson/${assignmentId}`}>
      <Button
        variant="link"
        className="p-1 h-8 w-8 bg-others-violet hover:bg-others-purple-light border-primary rounded-full transition-colors"
        title={assignmentName}
      >
        <ArrowRight className="h-4 w-4 text-primary" />
      </Button>
    </Link>
  )
}
