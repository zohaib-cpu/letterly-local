import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { NoteProps } from './types'
import { format } from 'date-fns'
import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import { DeleteStudentNoteDialog } from './delete-student-note-dialog'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { NoteForm } from './note-form'

export const Note = ({ title, createdAt, note, author, id }: NoteProps) => {
  const [isEditing, setIsEditing] = useState(false)

  if (isEditing) {
    return (
      <NoteForm
        initialData={{ id, title, note }}
        isVisible={true}
        onClose={() => setIsEditing(false)}
      />
    )
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex gap-4 items-center">
          <CardTitle className="text-sm font-bold">{title}</CardTitle>
          <span className="text-sm text-gray-500">
            {format(new Date(createdAt), 'MMMM d, yyyy | HH:mm:ss')}
          </span>
          <ActionsEllipsisDropdown triggerClassName="ml-auto">
            <DropdownMenuItem onClick={() => setIsEditing(true)}>Edit</DropdownMenuItem>
            <DeleteStudentNoteDialog id={id} title={title} />
          </ActionsEllipsisDropdown>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-gray-700 mb-4">{note}</p>
        <p className="text-sm text-gray-500">Created by {author.fullUserName}</p>
      </CardContent>
    </Card>
  )
}
