import React from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useFormContext } from 'react-hook-form'

interface VideoFeedbackFormProps {
  readOnly: boolean
}

export const VideoFeedbackForm: React.FC<VideoFeedbackFormProps> = ({ readOnly }) => {
  const { register, watch } = useFormContext<{
    feedbackText?: string
    internalNotes?: string
  }>()

  const feedbackText = watch('feedbackText') || ''
  const internalNotes = watch('internalNotes') || ''

  return (
    <div className="space-y-6">
      {/* Written Feedback Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Written Feedback</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="video-feedback">Overall Assessment</Label>
            <Textarea
              id="video-feedback"
              placeholder="Provide detailed feedback on the video submission..."
              className="min-h-[120px]"
              readOnly={readOnly}
              {...register('feedbackText')}
              value={feedbackText}
            />
          </div>
        </CardContent>
      </Card>

      {/* Additional Notes Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Additional Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="additional-notes">Internal Notes (Optional)</Label>
            <Textarea
              id="additional-notes"
              placeholder="Any additional notes for internal use..."
              className="min-h-[80px]"
              readOnly={readOnly}
              {...register('internalNotes')}
              value={internalNotes}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
