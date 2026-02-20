import { BadgeProps } from '../components/ui/badge'

export const getBadgeVariant = (value: string): BadgeProps['variant'] => {
  const lowercaseValue = value?.toLowerCase()

  // Assignment status color mapping
  // Orange for Draft 1
  if (lowercaseValue === 'draft 1') return 'draft_1'
  // Pink for Feedback 1
  if (lowercaseValue === 'feedback 1') return 'feedback_1'
  // Blue for Draft 2
  if (lowercaseValue === 'draft 2') return 'draft_2'
  // Purple for Feedback 2
  if (lowercaseValue === 'feedback 2') return 'feedback_2'
  // Green for Completed
  if (lowercaseValue === 'completed') return 'completed'
  // Dark Green for To Be Published & Published
  if (lowercaseValue === 'to be published' || lowercaseValue === 'published')
    return 'to_be_published'
  // Black for Plagiarized
  if (lowercaseValue === 'plagiarized') return 'plagiarized'
  // Gray for Not Started
  if (lowercaseValue === 'not started') return 'not_started'

  // Fallback for other assignment statuses
  if (lowercaseValue?.includes('draft 3')) return 'draft_2' // Use blue for Draft 3+
  if (lowercaseValue?.includes('feedback 3')) return 'feedback_2' // Use blue for Feedback 3+
  if (lowercaseValue?.includes('draft')) return 'draft_1' // Default draft color
  if (lowercaseValue?.includes('feedback')) return 'feedback_1' // Default feedback color (pink)

  // Legacy mappings for other UI elements
  if (lowercaseValue?.includes('active')) return 'active'
  if (lowercaseValue?.includes('inactive')) return 'inactive'
  if (lowercaseValue?.includes('todo')) return 'todo'
  if (lowercaseValue?.includes('closed')) return 'closed'
  if (lowercaseValue?.includes('due soon')) return 'due_soon'
  if (lowercaseValue?.includes('complete')) return 'completed'
  if (lowercaseValue?.includes('recording') || lowercaseValue?.includes('video')) {
    return 'video'
  }
  if (lowercaseValue?.includes('lesson')) return 'lesson'
  if (lowercaseValue?.includes('worksheet')) return 'worksheet'
  if (lowercaseValue?.includes('essay')) return 'essay'
  if (lowercaseValue?.includes('student')) return 'published'
  if (lowercaseValue?.includes('admin')) return 'feedback'
  if (lowercaseValue?.includes('coach')) return 'closed'
  if (lowercaseValue === 'in progress') return 'in_progress'
  if (lowercaseValue === 'default') return 'default'

  return 'default'
}
