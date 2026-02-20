import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { VideoAssignmentsData } from '../../types'
import { useState } from 'react'
import { Upload, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react'
// import { useOrganization } from '@/hooks/useOrganization'
import { useToasts } from '@/context/toast-provider'

interface StepSubmitProps {
  onPrevious: () => void
  onSubmit: (formData: any, event: any) => void
}

export default function StepSubmit({ onPrevious, onSubmit }: StepSubmitProps) {
  const { dialogData } = useDialogContext<VideoAssignmentsData>()
  const { addSuccessToast, addErrorToast } = useToasts()

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle'
  )
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const recordedVideo = dialogData.recordedVideo as Blob | null
  const {
    assignmentName,
    essayWordLimitMin,
    essayWordLimitMax
    // id,
    // class: classData,
    // classTopic
  } = dialogData

  // Format duration from seconds to mm:ss
  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  const handleSubmit = async () => {
    if (!recordedVideo) {
      setErrorMessage('No video recorded yet')
      setSubmitStatus('error')
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('submitting')
    setErrorMessage(null)

    try {
      // Call the parent's onSubmit function which handles the draft submission
      // Pass empty form data since the video is already in dialogData.recordedVideo
      await onSubmit({ video: null }, { nativeEvent: { submitter: { id: 'submit' } } } as any)

      // Success!
      setSubmitStatus('success')
      addSuccessToast('Video draft has been successfully submitted!')
    } catch (error: any) {
      console.error('🎯 StepSubmit submission error:', error)
      setSubmitStatus('error')
      setErrorMessage(error.message || 'Failed to submit video draft. Please try again.')
      addErrorToast(`Submission failed: ${error.message}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  const goBackToPreview = () => {
    onPrevious()
  }

  if (!recordedVideo) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500 mb-4">No video recorded yet.</p>
        <Button onClick={goBackToPreview}>Go Back to Preview</Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold mb-2">Submit Your Video Draft</h3>
          <p className="text-sm text-gray-600 mb-4">
            Review your submission details and submit your video draft for coach review
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Submission Summary */}
        <Card className="p-4">
          <h4 className="font-medium mb-4">Submission Summary</h4>
          <div className="space-y-4">
            <div>
              <h5 className="font-medium text-sm mb-2">Assignment:</h5>
              <p className="text-sm text-gray-700">{assignmentName}</p>
            </div>

            <div>
              <h5 className="font-medium text-sm mb-2">Video Details:</h5>
              <div className="text-sm text-gray-700">
                <p>Duration: {formatDuration(dialogData.videoDuration || 0)}</p>
                <p>File Size: {(recordedVideo.size / (1024 * 1024)).toFixed(2)} MB</p>
                <p>Format: {recordedVideo.type}</p>
              </div>
            </div>

            <div>
              <h5 className="font-medium text-sm mb-2">Duration Requirements:</h5>
              <div className="text-sm text-gray-700">
                <p>Minimum: {formatDuration(essayWordLimitMin || 5)}</p>
                <p>Maximum: {formatDuration(essayWordLimitMax || 600)}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Submission Status */}
        <Card className="p-4">
          <h4 className="font-medium mb-4">Submission Status</h4>

          {submitStatus === 'idle' && (
            <div className="text-center py-8">
              <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-600">Ready to submit your video</p>
            </div>
          )}

          {submitStatus === 'submitting' && (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Submitting your video draft...</p>
              <p className="text-sm text-gray-500 mt-2">
                Please wait while we process your submission
              </p>
            </div>
          )}

          {submitStatus === 'success' && (
            <div className="text-center py-8">
              <CheckCircle className="w-12 h-12 mx-auto mb-4 text-green-600" />
              <p className="text-green-600 font-medium">Video draft submitted successfully!</p>
              <p className="text-sm text-gray-500 mt-2">
                Your video draft has been submitted and is ready for coach review.
              </p>
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="text-center py-8">
              <AlertCircle className="w-12 h-12 mx-auto mb-4 text-red-600" />
              <p className="text-red-600 font-medium">Submission failed</p>
              {errorMessage && <p className="text-sm text-red-500 mt-2">{errorMessage}</p>}
            </div>
          )}
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between">
        <Button onClick={goBackToPreview} variant="outlined" disabled={isSubmitting}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Preview
        </Button>

        <Button
          onClick={handleSubmit}
          disabled={!recordedVideo || isSubmitting || submitStatus === 'success'}
          variant="default"
          size="default"
        >
          {isSubmitting ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Submitting...
            </>
          ) : submitStatus === 'success' ? (
            <>
              <CheckCircle className="w-4 h-4 mr-2" />
              Draft Submitted
            </>
          ) : (
            <>
              <Upload className="w-4 h-4 mr-2" />
              Submit Draft
            </>
          )}
        </Button>
      </div>

      {/* Important Notes */}
      <Card className="p-4 bg-blue-50">
        <h4 className="font-medium text-blue-900 mb-2">Important Notes:</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Your video draft will be submitted for coach review</li>
          <li>• Once submitted, you cannot edit this draft</li>
          <li>• Your coach will review your video and provide feedback</li>
          <li>• You can submit new drafts after receiving feedback</li>
        </ul>
      </Card>
    </div>
  )
}
