import { useOrganization } from '@/hooks/useOrganization'
import { queryClient } from '@/lib/query-client'
import { useSubmitSubmission } from '@/services/mutation/useSubmitSubmission'
import { useUpdateSubmission } from '@/services/mutation/useUpdateSubmission'
import { useCreateNewSubmission } from '@/services/mutation/useCreateNewSubmission'
import { StudentVideoFormData } from '@/components/common/student-assignments-dialogs/student-video/types'
import { SubmitHandler, UseFormReturn } from 'react-hook-form'
import { catchAxiosError } from 'utils/catch-axios-error'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { SubmissionDto } from '@/services/LetterlyApi'
import { VideoAssignmentsData } from '../../types'
// import { api } from '@/services/api'

export const useSubmitStudentVideo = (
  formReturn: UseFormReturn<StudentVideoFormData>,
  assignmentId: number,
  classTopicId: number,
  classId: number,
  setLocalSubmission: (submission: SubmissionDto) => void,
  submissionData?: SubmissionDto
) => {
  const submitStudentVideo = useSubmitSubmission()
  const updateStudentVideo = useUpdateSubmission()
  const createNewSubmission = useCreateNewSubmission()
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose, dialogData, updateDialogData, shouldCloseDialogRef } =
    useDialogContext<VideoAssignmentsData>()

  const handleSubmit: SubmitHandler<StudentVideoFormData> = async (formData, event) => {
    // const { video } = formData || {}
    const submitterId = (event?.nativeEvent as SubmitEvent)?.submitter?.id
    const isUpdate = submitterId === 'update'

    console.log('🎬 handleSubmit called:', {
      submitterId,
      isUpdate,
      hasSubmissionData: !!submissionData,
      submissionId: submissionData?.id,
      submissionClosed: submissionData?.closed,
      hasVideo: !!(formData.video || dialogData.recordedVideo)
    })

    try {
      if (isUpdate) {
        await updateStudentVideo.mutateAsync(
          [
            organization,
            classId,
            classTopicId,
            assignmentId,
            {
              // For video assignments, we don't have autosaveContent like essays
              // Instead, we'll handle video upload separately
            }
          ],
          {
            onSuccess: (data) => {
              setLocalSubmission(data.data)
              addSuccessToast(`Video assignment has been successfully updated.`)
              if (shouldCloseDialogRef.current) {
                handleClose()
              }
            },
            onError: (error) => {
              addErrorToast(catchAxiosError(error))
              if (shouldCloseDialogRef.current) {
                shouldCloseDialogRef.current = false
              }
            }
          }
        )
      } else {
        // For new video submissions (including new rounds), we need to upload to Mux first
        const videoFile = formData.video || dialogData.recordedVideo // Check form field first, then dialog context

        if (!videoFile) {
          throw new Error('No video file found. Please record a video first.')
        }

        // Step 0: Ensure we have a submission ID - create submission if it doesn't exist
        // For new rounds (round 2, 3, etc.), submission might already exist but not be closed yet
        // We need to check if submission exists AND is not closed, otherwise create a new one
        let submissionId = submissionData?.id
        const isSubmissionClosed = submissionData?.closed || false
        let createdNewSubmission = false
        let newSubmissionData: SubmissionDto | undefined

        // If submission doesn't exist, or exists but is closed (old submission from previous round),
        // we need to create a new one
        if (!submissionId || isSubmissionClosed) {
          console.log('📝 Creating new submission before video upload...', {
            hasSubmissionId: !!submissionId,
            isClosed: isSubmissionClosed
          })
          try {
            const newSubmission = await createNewSubmission.mutateAsync([
              organization,
              classId,
              classTopicId,
              assignmentId
            ])
            submissionId = newSubmission.data?.id
            newSubmissionData = newSubmission.data
            if (newSubmissionData) {
              setLocalSubmission(newSubmissionData)
              createdNewSubmission = true
            }

            if (!submissionId) {
              throw new Error('Failed to create submission: No ID returned')
            }
            console.log('✅ Submission created with ID:', submissionId)
          } catch (error) {
            console.error('❌ Failed to create submission:', error)
            throw new Error(`Failed to create submission: ${catchAxiosError(error)}`)
          }
        } else {
          console.log(
            '✅ Using existing submission ID:',
            submissionId,
            'closed:',
            isSubmissionClosed
          )
        }

        // Step 1: Upload video to Mux using direct fetch to Next.js API route
        const uploadFormData = new FormData()
        uploadFormData.append('file', videoFile, 'recorded-video.webm')
        uploadFormData.append('fileName', 'recorded-video.webm')
        uploadFormData.append('duration', Math.round(videoFile.size / 1000).toString()) // Rough duration estimate
        uploadFormData.append(
          'metadata',
          JSON.stringify({
            type: videoFile.type,
            size: videoFile.size
          })
        )

        console.log('📤 Uploading video to submission:', submissionId)
        const uploadResponse = await fetch(
          `/api/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${submissionId}/video`,
          {
            method: 'POST',
            body: uploadFormData
          }
        )

        if (!uploadResponse.ok) {
          const errorText = await uploadResponse.text()
          console.error('❌ Video upload failed:', errorText)
          throw new Error(`Video upload failed: ${errorText}`)
        }

        const _uploadResult = await uploadResponse.json()
        console.log('✅ Video uploaded successfully')

        // Step 2: Commit the video submission
        console.log('💾 Committing video submission...')
        const commitResponse = await fetch(
          `/api/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${submissionId}/video/commit`,
          {
            method: 'POST'
          }
        )

        if (!commitResponse.ok) {
          const errorText = await commitResponse.text()
          console.error('❌ Video commit failed:', errorText)
          throw new Error(`Video commit failed: ${errorText}`)
        }

        const _commitResult = await commitResponse.json()
        console.log('✅ Video committed successfully')

        // Step 3: Update the submission status
        console.log('📋 Submitting final submission...')
        await submitStudentVideo.mutateAsync(
          [
            organization,
            classId,
            classTopicId,
            assignmentId,
            {
              // No files needed since we already uploaded to Mux
            }
          ],
          {
            onSuccess: () => {
              queryClient.invalidateQueries({ queryKey: ['student-assignments'] })
              queryClient.invalidateQueries({ queryKey: ['student-global-assignments'] })
              queryClient.invalidateQueries({ queryKey: ['student-class-topics'] })
              addSuccessToast(`Video draft has been successfully submitted.`)

              // Update dialog data to mark submission as closed - this will disable delete/re-record buttons
              if (dialogData.assignmentStatus) {
                // If we created a new submission, update latestSubmission to point to it
                // Otherwise, mark the existing latestSubmission as closed
                const updatedLatestSubmission =
                  createdNewSubmission && newSubmissionData
                    ? { ...newSubmissionData, closed: true }
                    : dialogData.assignmentStatus.latestSubmission
                      ? { ...dialogData.assignmentStatus.latestSubmission, closed: true }
                      : undefined

                if (updatedLatestSubmission) {
                  updateDialogData({
                    assignmentStatus: {
                      ...dialogData.assignmentStatus,
                      latestSubmission: updatedLatestSubmission
                    }
                  })

                  // Also update local submission state if it matches the submission we just submitted
                  if (
                    submissionId &&
                    (submissionData?.id === submissionId || createdNewSubmission)
                  ) {
                    setLocalSubmission(updatedLatestSubmission)
                  }
                }
              }

              // Emit custom event to notify UI that submission is complete
              document.dispatchEvent(new CustomEvent('videoSubmissionComplete'))
              handleClose()
            },
            onError: (error) => {
              console.error('🎥 Final submission error:', error)
              addErrorToast(catchAxiosError(error))
              // Emit custom event to notify UI that submission failed
              document.dispatchEvent(new CustomEvent('videoSubmissionError'))
            }
          }
        )
      }
    } catch (error) {
      formReturn.setError('root.serverError', {
        message: catchAxiosError(error)
      })
      // Emit custom event to notify UI that submission failed
      document.dispatchEvent(new CustomEvent('videoSubmissionError'))
    }
  }

  return handleSubmit
}
