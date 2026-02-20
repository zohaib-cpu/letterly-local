import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import React from 'react'
import { useReinitializeUser } from '@/components/pages/admin/admin-organization-users/partials/reinitialize-user/hooks/useReinitializeUser'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger
} from '@/components/ui/alert-dialog'

export const ReinitializeUser: React.FC<{
  userId: string | number
  userName: string
  type: 'user' | 'insights'
}> = (props) => {
  const { userId, userName, type } = props
  const handleSubmit = useReinitializeUser(userId, userName, type)

  const insightsData = ['Matrix', 'StatisticsRubric', 'Statistic', 'StatisticTrendItem']
  const userData = [
    ...insightsData,
    'UserPayment',
    'UserCourse',
    'StudentClassStatus',
    'StudentLessonStatus',
    'AssignmentStatus',
    'Submission',
    'FeedbackKnowledgePoint',
    'FeedbackGrade',
    'Email',
    'Event',
    'UserLink'
  ]

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
          Reinitialize {type === 'insights' ? 'insights' : 'user'}
        </DropdownMenuItem>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Are you sure you want to reinitialize this{' '}
            {type === 'insights' ? 'user`s insights data' : 'user'}
          </AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete data from the database from
            the following tables:
            <ol className="font-bold mt-2">
              {type === 'insights'
                ? insightsData.map((el) => {
                    return <li key={el}>{el}</li>
                  })
                : userData.map((el) => {
                    return <li key={el}>{el}</li>
                  })}
            </ol>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleSubmit}>Reinitialize</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
