import { StatisticDto } from '@/services/LetterlyApi'
import { formatNumber } from '@/utils/format-number'
import { Book, CheckCircle, Clock, FileText, LucideIcon, Percent, Star, Trophy } from 'lucide-react'

interface StylePattern {
  gradientClass: string
  iconBg: string
  iconColor: string
  decorationClass: string
}

interface InsightConfig {
  key: keyof StatisticDto
  icon: LucideIcon
  description: string
  format: (value: number) => string | number
}

export const STYLE_PATTERNS: StylePattern[] = [
  {
    gradientClass: 'bg-gradient-primary',
    iconBg: '#F0DFF0',
    iconColor: '#A22CAA',
    decorationClass: 'left-[40%] -top-[21px]'
  },
  {
    gradientClass: 'bg-gradient-secondary',
    iconBg: '#A5CFE4',
    iconColor: '#033AA5',
    decorationClass: 'right-[30%] -bottom-[35%]'
  },
  {
    gradientClass: 'bg-gradient-tertiary',
    iconBg: '#F4DBC5',
    iconColor: '#F9870F',
    decorationClass: ''
  }
]

export const INSIGHTS_CONFIG: InsightConfig[] = [
  {
    key: 'wordWritten',
    icon: FileText,
    description: 'Words Written this Month!',
    format: (value) => formatNumber(value)
  },
  {
    key: 'timeSpentStudying',
    icon: Clock,
    description: 'Minutes Spent Writing!',
    format: (value) => formatNumber(value)
  },
  {
    key: 'numberAssignments',
    icon: Book,
    description: 'Assignments Completed',
    format: (value) => value
  },
  {
    key: 'numberArticlesPublished',
    icon: Trophy,
    description: 'Articles Published',
    format: (value) => value
  },
  {
    key: 'feedbackRevisedPercentage',
    icon: CheckCircle,
    description: 'Feedback Revision Rate',
    format: (value) => `${value}%`
  },
  {
    key: 'averageGrade',
    icon: Star,
    description: 'Overall Grade Average',
    format: (value) => `${value}%`
  },
  {
    key: 'assignmentsOnTimePercentage',
    icon: Percent,
    description: 'Assignments Submitted on Time',
    format: (value) => `${value}%`
  },
  {
    key: 'skillImproved',
    icon: Trophy,
    description: 'Skills Improved',
    format: (value) => value
  }
]
