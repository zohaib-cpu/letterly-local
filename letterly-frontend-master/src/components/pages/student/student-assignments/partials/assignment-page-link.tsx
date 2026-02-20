'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useOrganization } from '@/hooks/useOrganization'

interface AssignmentPageLinkProps {
  assignmentId: number | string
  assignmentName: string
  assignmentType: string
}

export const AssignmentPageLink: React.FC<AssignmentPageLinkProps> = ({
  assignmentId,
  assignmentName,
  assignmentType
}) => {
  const { organization } = useOrganization()

  // Map assignment types to route paths
  const getRoutePath = (type: string) => {
    const normalizedType = type.toLowerCase()
    // Map both 'video' and 'recording' to 'recording' route (video was renamed to recording)
    if (normalizedType === 'recording' || normalizedType === 'video') {
      return 'recording'
    }
    return normalizedType
  }

  const routePath = getRoutePath(assignmentType)

  return (
    <Link href={`/${organization}/student/assignments/${routePath}/${assignmentId}`}>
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
