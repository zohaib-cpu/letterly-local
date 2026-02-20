import { SkillsBox } from '@/components/common/form/dialog-form/partials/skills-box'
import { SubmissionDto, FeedbackGradeDto } from '@/services/LetterlyApi'
import React from 'react'

interface GradesTabProps {
  data: SubmissionDto
}

interface GradesAccumulator {
  regularGrades: FeedbackGradeDto[]
  totalGrade: FeedbackGradeDto | undefined
}

export const GradesTab: React.FC<GradesTabProps> = ({ data }) => {
  const { feedbackGrades } = data

  if (!feedbackGrades?.length) {
    return (
      <div className="mt-6">
        <div
          className="p-6 bg-gray-50 border border-gray-200 rounded-lg text-center"
          data-testid="grades-tab-no-data"
        >
          <div className="text-gray-500 font-medium">No Grades Available</div>
          <div className="text-gray-400 text-sm mt-1">
            Grades will appear here once feedback is provided
          </div>
        </div>
      </div>
    )
  }

  const { regularGrades, totalGrade } = feedbackGrades.reduce<GradesAccumulator>(
    (acc, grade) => {
      if (grade.rubricType.totalGrade) {
        acc.totalGrade = grade
      } else {
        acc.regularGrades.push(grade)
      }
      return acc
    },
    { regularGrades: [], totalGrade: undefined }
  )

  return (
    <div className="mt-6" data-testid="grades-tab-content">
      {regularGrades.map((grade) => (
        <SkillsBox
          key={grade.rubricType.id}
          name={grade.rubricType.rubricType}
          value={grade.grade}
          maxValue={grade.rubricType.maxGrade}
          isStudent
          isOverall={false}
        />
      ))}

      {totalGrade && (
        <SkillsBox
          key={totalGrade.rubricType.id}
          name={totalGrade.rubricType.rubricType}
          value={totalGrade.grade}
          maxValue={totalGrade.rubricType.maxGrade}
          isStudent
          isOverall={true}
        />
      )}
    </div>
  )
}
