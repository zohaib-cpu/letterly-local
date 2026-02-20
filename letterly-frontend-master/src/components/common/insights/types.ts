export interface InsightsProgressProps {
  assignments: number
  articlesPublished: number
  averageGrade: number
  wordsWritten: number
  hoursSpent: number
  assignmentsCompleted: number
  feedbackRevised: number
  knowledgePointsImproved: number
}

export interface SkillBarProps {
  name: string
  value: number
  average: number
  color?: string
}

export type DateRange = {
  startDate: string
  endDate: string
}

export type MatrixSkills = {
  skillName: string
  skillProgress: number
}

export type MatrixSkillGroup = {
  skillGroupName: string
  skillGroups: MatrixSkills[]
}

export type MatrixData = {
  date: string
  skills: MatrixSkillGroup[]
}

export interface MarkLabel {
  label: React.ReactNode
  style: {
    width: string
    marginTop: string
  }
}

export interface DateMark {
  date: Date
  isActive: boolean
  rangeEndDate?: Date
}

export interface SliderMark {
  label: React.ReactNode
  style: {
    width: string
    marginTop: string
  }
}

export interface InsightsDataPeriod {
  startDate: Date | string | undefined
  endDate: Date | string | undefined
}

export type Marks = Record<number, SliderMark>
