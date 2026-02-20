import { PasswordPolicyDto } from '../../services/LetterlyApi'
import { CommonRegexValidation } from '@/types/common-regex-validation'

export const generatePasswordRequirements = (
  policy?: PasswordPolicyDto
): CommonRegexValidation[] => {
  const requirements: CommonRegexValidation[] = []

  if (policy?.minLength || policy?.maxLength) {
    requirements.push({
      id: 'length',
      label: `${policy.minLength}-${policy.maxLength} Characters`,
      regex: new RegExp(`^.{${policy.minLength},${policy.maxLength}}$`),
      message: `Password must be between ${policy.minLength} and ${policy.maxLength} characters`
    })
  }

  if (policy?.minUpperCase) {
    requirements.push({
      id: 'capital',
      label: `At least ${policy.minUpperCase} capital letter(s)`,
      regex: new RegExp(`(?=(.*[A-Z]){${policy.minUpperCase}})`),
      message: `Password must contain at least ${policy.minUpperCase} capital letter(s)`
    })
  }

  if (policy?.minLowerCase) {
    requirements.push({
      id: 'lowercase',
      label: `At least ${policy.minLowerCase} lowercase letter(s)`,
      regex: new RegExp(`(?=(.*[a-z]){${policy.minLowerCase}})`),
      message: `Password must contain at least ${policy.minLowerCase} lowercase letter(s)`
    })
  }

  if (policy?.minNumbers) {
    requirements.push({
      id: 'number',
      label: `At least ${policy.minNumbers} number(s)`,
      regex: new RegExp(`(?=(.*[0-9]){${policy.minNumbers}})`),
      message: `Password must contain at least ${policy.minNumbers} number(s)`
    })
  }

  if (policy?.minSpecialCharacters) {
    requirements.push({
      id: 'special',
      label: `At least ${policy.minSpecialCharacters} special character(s)`,
      regex: new RegExp(
        `(?=(.*[!@#$%^&*()_+\\-=\\[\\]{};':"\\\\|,.<>/?]){${policy.minSpecialCharacters}})`
      ),
      message: `Password must contain at least ${policy.minSpecialCharacters} special character(s)`
    })
  }

  requirements.push({
    id: 'spaces',
    label: 'No spaces',
    regex: /^\S*$/,
    message: 'Password must not contain spaces'
  })

  requirements.push({
    id: 'match',
    label: 'Passwords must match',
    regex: /.*/,
    message: 'Passwords must match'
  })

  return requirements
}

export const ALLOWED_FILE_TYPES = {
  // Images
  JPEG: 'image/jpeg',
  PNG: 'image/png',
  WEBP: 'image/webp',
  SVG: 'image/svg+xml',
  // Documents
  PDF: 'application/pdf',
  DOC: 'application/msword',
  DOCX: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  // Videos
  MP4: 'video/mp4'
} as const

export type AllowedFileType = (typeof ALLOWED_FILE_TYPES)[keyof typeof ALLOWED_FILE_TYPES]

export const FILE_TYPE_GROUPS = {
  IMAGES: ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'] as AllowedFileType[],
  FILES: [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'video/mp4'
  ] as AllowedFileType[]
} as const
