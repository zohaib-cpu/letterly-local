import { StepVideoDraftView } from './step-video-draft-view'
import { SubmissionDto } from '@/services/LetterlyApi'

interface VideoDraftViewProps {
  data: SubmissionDto
}

export default function VideoDraftView({ data }: VideoDraftViewProps) {
  return <StepVideoDraftView data={data} />
}
