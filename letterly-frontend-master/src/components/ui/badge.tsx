import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'

import { cn } from 'utils/cn'

const badgeVariants = cva(
  'inline-flex items-center capitalize font-normal text-[10px] px-1.5 py-1 rounded-full ' +
    'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent',
  {
    variants: {
      variant: {
        default: 'bg-gray-100 text-gray-500',
        published: 'bg-badge-published-bg text-badge-published-text',
        feedback: 'bg-others-pink-light text-others-pink',
        draft: 'bg-others-orange-light text-others-orange',
        in_progress: 'bg-others-teal-light text-others-teal',
        due_soon: 'bg-others-pink-light text-others-pink',
        todo: 'bg-others-yellow-light text-others-yellow',
        closed: 'bg-others-red-light text-others-red',
        essay: 'bg-secondary-50 text-secondary',
        lesson: 'bg-others-purple-light text-others-purple',
        worksheet: 'bg-others-teal-light text-others-teal',
        video: 'bg-[#FFEBD8] text-[#FF7C00] border-0',
        not_started: 'bg-gray-100 text-gray-500',
        active: 'bg-badge-active-bg text-badge-active-text',
        inactive: 'bg-badge-inactive-bg text-badge-inactive-text',
        // New assignment status variants
        draft_1: 'bg-assignment-draft-1-bg text-assignment-draft-1-text',
        feedback_1: 'bg-assignment-feedback-1-bg text-assignment-feedback-1-text',
        draft_2: 'bg-assignment-draft-2-bg text-assignment-draft-2-text',
        feedback_2: 'bg-assignment-feedback-2-bg text-assignment-feedback-2-text',
        completed: 'bg-assignment-completed-bg text-assignment-completed-text',
        to_be_published: 'bg-others-teal text-white',
        plagiarized: 'bg-gray-700 text-white',
        // Admin assignment status variants - matching user's color scheme
        destructive: 'bg-red-500 text-white', // Red for overdue/critical
        warning: 'bg-yellow-500 text-white', // Yellow for due soon/warning
        success: 'bg-green-500 text-white', // Green for on track/success
        secondary: 'bg-gray-500 text-white', // Gray for neutral states
        // Submission status variants
        overdue: 'bg-red-500 text-white',
        'due soon': 'bg-yellow-500 text-white',
        'on track': 'bg-green-500 text-white',
        'submitted on time': 'bg-green-500 text-white',
        'late but submitted': 'bg-orange-500 text-white',
        'no due date': 'bg-gray-400 text-white',
        // Feedback status variants - using standard colors
        'waiting for submission': 'bg-gray-400 text-white',
        'grading overdue': 'bg-red-500 text-white',
        'grading due soon': 'bg-yellow-500 text-white',
        'awaiting feedback': 'bg-blue-500 text-white',
        'graded on time': 'bg-green-500 text-white',
        'graded late': 'bg-orange-500 text-white',
        // Legacy variants for backward compatibility
        grading_overdue: 'bg-red-500 text-white',
        grading_due_soon: 'bg-yellow-500 text-white',
        graded_on_time: 'bg-green-500 text-white',
        graded_late: 'bg-orange-500 text-white',
        awaiting_feedback: 'bg-blue-500 text-white'
      },
      size: {
        menu: 'uppercase py-0.5',
        table: 'rounded-lg py-1 px-2 text-sm whitespace-nowrap'
      }
    }
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant, size, ...props }, ref) => (
    <div className={cn(badgeVariants({ variant, size }), className)} ref={ref} {...props} />
  )
)
Badge.displayName = 'Badge'

export { Badge, badgeVariants }
