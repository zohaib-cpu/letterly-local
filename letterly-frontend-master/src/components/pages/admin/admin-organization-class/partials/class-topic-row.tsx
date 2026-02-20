import React, { useState } from 'react'
import { ClassTopicDto } from '@/services/LetterlyApi'
import { DialogLessonEdit } from '@/components/common/admin-lesson-dialog/dialog-lesson-edit'
import { AddAssignmentDropdown } from './add-assignment-dropdown'
import { ClassTopicAssignments } from './class-topic-assignments'
import { Button } from '@/components/ui/button'
import { Plus, Pencil, ChevronDown, ChevronRight } from 'lucide-react'

interface ClassTopicRowProps {
  classTopic: ClassTopicDto
}

export const ClassTopicRow: React.FC<ClassTopicRowProps> = ({ classTopic }) => {
  const [isExpanded, setIsExpanded] = useState(true)

  return (
    <div>
      {/* Class Topic Header Row */}
      <div className="grid grid-cols-3 items-center p-4 hover:bg-gray-50 gap-4">
        {/* First Column: Class Topic Name */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 font-bold text-left"
          >
            {isExpanded ? (
              <ChevronDown size={16} className="text-muted-foreground" />
            ) : (
              <ChevronRight size={16} className="text-muted-foreground" />
            )}
            {classTopic.title}
          </button>
        </div>
        {/* Second Column: Add Content Button - aligned with assignment type badge */}
        <div className="flex items-center justify-center">
          <AddAssignmentDropdown
            classData={classTopic.class}
            classTopicData={classTopic}
            buttonLabel="Add Content"
            renderAsText={true}
          />
        </div>
        {/* Third Column: Edit Button */}
        <div className="flex items-center justify-end">
          <DialogLessonEdit
            data={classTopic}
            triggerButton={
              <Button variant="ghost" className="p-2">
                <Pencil size={16} />
              </Button>
            }
          />
        </div>
      </div>

      {/* Assignments under this class topic */}
      {isExpanded && (
        <div className="bg-gray-50 border-t">
          <ClassTopicAssignments classTopicId={classTopic.id} />
        </div>
      )}
    </div>
  )
}
