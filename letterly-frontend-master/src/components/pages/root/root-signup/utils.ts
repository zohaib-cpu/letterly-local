import { QuestionAnswer } from './types'

export const formatPhoneNumber = (phoneNumber: string | undefined | null): string | undefined => {
  if (!phoneNumber) return undefined

  const cleaned = phoneNumber.replace(/[^\d+]/g, '')

  if (!cleaned) return undefined

  if (cleaned.startsWith('+1')) {
    const digits = cleaned.slice(2)
    if (digits.length === 9 || digits.length === 10) {
      return `+1${digits}`
    }
  }

  if (!cleaned.startsWith('+')) {
    const withoutLeadingOne = cleaned.startsWith('1') ? cleaned.slice(1) : cleaned

    if (withoutLeadingOne.length === 9 || withoutLeadingOne.length === 10) {
      return `+1${withoutLeadingOne}`
    }
  }

  if (cleaned.startsWith('+48')) {
    const digits = cleaned.slice(3)
    if (digits.length === 9) {
      return `+48${digits}`
    }
  }

  if (cleaned.startsWith('48') && !cleaned.startsWith('+') && cleaned.length === 11) {
    return `+${cleaned}`
  }

  return undefined
}

export const formatSignUpAnswers = (questions?: (QuestionAnswer | null)[]) => {
  if (!questions) return {}

  return Object.entries(questions).reduce(
    (acc, [id, value]) => {
      if (value?.answer) {
        // Handle string answers (text input)
        if (typeof value.answer === 'string') {
          acc[id] = value.answer.split(' ').filter((answer) => answer.length > 0)
        }
        // Handle array answers (multiselect)
        else if (Array.isArray(value.answer)) {
          acc[id] = value.answer.map((item: any) => item.label || item).filter(Boolean)
        }
      }
      return acc
    },
    {} as Record<string, string[]>
  )
}
