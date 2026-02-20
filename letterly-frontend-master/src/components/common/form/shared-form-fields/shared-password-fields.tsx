import { generatePasswordRequirements } from '@/utils/validation/consts'
import { Check, X } from 'lucide-react'
import { useFormContext } from 'react-hook-form'

import React from 'react'
import { FormText } from '@/components/common/form/components/form-text'
import { PasswordPolicyDto } from '@/services/LetterlyApi'
import {
  SHARED_FORM_FIELD,
  SHARED_FORM_LABEL,
  SHARED_FORM_PLACEHOLDER
} from '@/components/common/form/shared-form-fields/consts'
import { cn } from '@/utils/cn'

export const SharedPasswordFields: React.FC<{
  isPersonalDetails?: boolean
  isDialog?: boolean
  isOldPassword?: boolean
  isTemporaryPassword?: boolean
  passwordPolicy?: PasswordPolicyDto
}> = (props) => {
  const {
    passwordPolicy,
    isTemporaryPassword = false,
    isOldPassword = false,
    isPersonalDetails = false,
    isDialog = false
  } = props

  const { watch } = useFormContext()
  const password = watch(SHARED_FORM_FIELD.NEW_PASSWORD)
  const confirmPassword = watch(SHARED_FORM_FIELD.CONFIRM_PASSWORD)

  const requirements = generatePasswordRequirements(passwordPolicy)

  const checkRequirement = (regex: RegExp, id: string) => {
    if (!password) return false
    if (id === 'match') {
      return password === confirmPassword && password !== '' && confirmPassword !== ''
    }
    return regex.test(password)
  }

  return (
    <>
      <div
        className={cn('space-y-2', {
          'grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mt-4': isPersonalDetails,
          'grid grid-cols-2 gap-4 space-y-0': isDialog
        })}
      >
        {isTemporaryPassword && (
          <FormText
            name={SHARED_FORM_FIELD.TEMPORARY_PASSWORD}
            label={SHARED_FORM_LABEL[SHARED_FORM_FIELD.TEMPORARY_PASSWORD]}
            placeholder={SHARED_FORM_PLACEHOLDER[SHARED_FORM_FIELD.TEMPORARY_PASSWORD]}
            type="password"
            required
            showPasswordToggle
            variant="form"
            className="w-full"
            wrapperClass={cn('space-y-2', {
              'grid lg:grid-cols-[100px_1fr] items-center gap-4 space-y-0': isPersonalDetails
            })}
          />
        )}
        {isOldPassword && (
          <FormText
            name={SHARED_FORM_FIELD.OLD_PASSWORD}
            label={SHARED_FORM_LABEL[SHARED_FORM_FIELD.OLD_PASSWORD]}
            placeholder={SHARED_FORM_PLACEHOLDER[SHARED_FORM_FIELD.OLD_PASSWORD]}
            type="password"
            required
            showPasswordToggle
            variant="form"
            className="w-full"
            wrapperClass={cn('space-y-2', {
              'grid lg:grid-cols-[100px_1fr] items-center gap-4 space-y-0': isPersonalDetails
            })}
          />
        )}
        <FormText
          name={SHARED_FORM_FIELD.NEW_PASSWORD}
          label={SHARED_FORM_LABEL[SHARED_FORM_FIELD.NEW_PASSWORD]}
          placeholder={SHARED_FORM_PLACEHOLDER[SHARED_FORM_FIELD.NEW_PASSWORD]}
          type="password"
          required
          showPasswordToggle
          variant="form"
          className="w-full"
          wrapperClass={cn('space-y-2', {
            'grid lg:grid-cols-[100px_1fr] items-center gap-4 space-y-0': isPersonalDetails
          })}
        />
        <FormText
          name={SHARED_FORM_FIELD.CONFIRM_PASSWORD}
          label={SHARED_FORM_LABEL[SHARED_FORM_FIELD.CONFIRM_PASSWORD]}
          placeholder={SHARED_FORM_PLACEHOLDER[SHARED_FORM_FIELD.CONFIRM_PASSWORD]}
          type="password"
          required
          showPasswordToggle
          variant="form"
          className="w-full"
          wrapperClass={cn('space-y-2', {
            'grid lg:grid-cols-[100px_1fr] items-center gap-4 space-y-0': isPersonalDetails
          })}
        />
      </div>
      <div className="space-y-2 mt-4">
        {requirements.map((req) => {
          const isValid = checkRequirement(req.regex, req.id)
          return (
            <div
              key={req.id}
              className={`flex items-center gap-2 text-sm ${
                password || (req.id === 'match' && confirmPassword)
                  ? isValid
                    ? 'text-[var(--green)]'
                    : 'text-[var(--red)]'
                  : 'text-gray-500'
              }`}
            >
              <div className="w-4 h-4">
                {password || (req.id === 'match' && confirmPassword) ? (
                  isValid ? (
                    <Check className="w-4 h-4 text-[var(--green)]" />
                  ) : (
                    <X className="w-4 h-4 text-[var(--red)]" />
                  )
                ) : (
                  <X className="w-4 h-4 text-gray-500" />
                )}
              </div>
              <span>{req.label}</span>
            </div>
          )
        })}
      </div>
    </>
  )
}
