import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Trash2, X } from 'lucide-react'

interface DeleteCommentConfirmationProps {
  isOpen: boolean
  onConfirm: () => void
  onCancel: () => void
  commentText?: string
}

export const DeleteCommentConfirmation: React.FC<DeleteCommentConfirmationProps> = ({
  isOpen,
  onConfirm,
  onCancel,
  commentText
}) => {
  if (!isOpen) return null

  return (
    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 rounded-lg">
      <Card className="w-96 max-w-md mx-4">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100 rounded-full">
              <Trash2 className="h-5 w-5 text-red-600" />
            </div>
            <CardTitle className="text-lg font-semibold text-gray-900">Delete Comment</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-700">Are you sure you want to delete this comment?</p>
          {commentText && (
            <div className="bg-gray-50 p-3 rounded-lg border">
              <p className="text-sm text-gray-600 italic">
                &ldquo;
                {commentText.length > 100 ? `${commentText.substring(0, 100)}...` : commentText}
                &rdquo;
              </p>
            </div>
          )}
          <p className="text-sm text-gray-500">This action cannot be undone.</p>
          <div className="flex gap-3 pt-2">
            <Button variant="outline" onClick={onCancel} className="flex-1">
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button variant="destructive" onClick={onConfirm} className="flex-1">
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
