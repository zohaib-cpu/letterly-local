'use client'

import React, { useState } from 'react'
import { useStudentClassTopics } from '@/services/query/useStudentClassTopics'
import { useClassId } from '@/hooks/useClassId'
import { useOrganization } from '@/hooks/useOrganization'
import { useParentChildDetails } from '@/hooks/useParentChildDetails'
import { useSubscriptionClass } from '../hooks/useSubscriptionClass'
import { useActiveTab } from './study-plan-tabs'
import { ClassTopicAssignmentsSection, ClassTopic } from './class-topic-assignments-section'
import { AssignmentDto } from '@/services/LetterlyApi'

export const StudentAssignmentsList: React.FC<{ tabId?: string }> = ({ tabId = 'assignments' }) => {
  const { organization } = useOrganization()
  const { parentHeaders } = useParentChildDetails()
  const { classId } = useClassId()
  const [expandedTopics, setExpandedTopics] = useState<Record<number, boolean>>({})
  const activeTab = useActiveTab()
  const isActiveTab = activeTab === tabId

  // Check if the class is in a subscription program
  const { isSubscriptionClass, isClassDataPending, hasClassData } = useSubscriptionClass()

  const { data, error, isPending } = useStudentClassTopics([
    organization,
    classId,
    {
      take: 100
    },
    { headers: parentHeaders }
  ])

  const toggleTopic = (topicId: number) => {
    setExpandedTopics((prev) => ({
      ...prev,
      [topicId]: !prev[topicId]
    }))
  }

  // Don't show loading state - return null until data is loaded
  if (isPending || error || !data?.rawData) {
    return null
  }

  const classTopics = data?.rawData || []

  return (
    <div className="w-full space-y-4">
      {classTopics.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">No assignments available yet.</div>
      ) : (
        <div className="w-full space-y-4">
          {classTopics.map((topic: ClassTopic) => (
            <ClassTopicAssignmentsSection
              key={topic.id}
              topic={topic}
              isExpanded={expandedTopics[topic.id] ?? true}
              onToggle={() => toggleTopic(topic.id)}
              organization={organization}
              classId={classId}
              parentHeaders={parentHeaders}
              isSubscriptionClass={isSubscriptionClass}
              isClassDataPending={isClassDataPending}
              hasClassData={hasClassData}
              tabId={tabId}
              isActiveTab={isActiveTab}
              filterAssignments={(assignment: AssignmentDto) =>
                assignment.assignmentType?.assignmentType !== 'LESSON'
              }
            />
          ))}
        </div>
      )}
    </div>
  )
}
