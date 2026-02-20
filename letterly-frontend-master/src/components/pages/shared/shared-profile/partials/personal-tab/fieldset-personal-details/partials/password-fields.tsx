import { generatePasswordRequirements } from '@/utils/validation/consts'
import { Check, X } from 'lucide-react'
import { useFormContext } from 'react-hook-form'
import React from 'react'
import { FormText } from '@/components/common/form/components/form-text'
import { PasswordPolicyDto } from '../../../../../../../../services/LetterlyApi'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../../../consts'

export const PasswordFields: React.FC<{ passwordPolicy?: PasswordPolicyDto }> = (props) => {
  const { passwordPolicy } = props

  const { watch } = useFormContext()
  const password = watch(FORM_FIELD.NEW_PASSWORD)
  const confirmPassword = watch(FORM_FIELD.CONFIRM_PASSWORD)

  const requirements = generatePasswordRequirements(passwordPolicy)

  const checkRequirement = (regex: RegExp, id: string) => {
    if (!password) return false
    if (id === 'match') {
      return password === confirmPassword && password !== '' && confirmPassword !== ''
    }
    return regex.test(password)
  }

  return (
    <React.Fragment>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mt-4">
        <FormText
          name={FORM_FIELD.OLD_PASSWORD}
          label={FORM_LABEL[FORM_FIELD.OLD_PASSWORD]}
          placeholder={FORM_PLACEHOLDER[FORM_FIELD.OLD_PASSWORD]}
          type="password"
          className="w-full"
          wrapperClass="grid lg:grid-cols-[100px_1fr] items-center gap-4"
          variant="form"
          showPasswordToggle
        />
        <FormText
          name={FORM_FIELD.NEW_PASSWORD}
          label={FORM_LABEL[FORM_FIELD.NEW_PASSWORD]}
          placeholder={FORM_PLACEHOLDER[FORM_FIELD.NEW_PASSWORD]}
          type="password"
          className="w-full"
          wrapperClass="grid lg:grid-cols-[100px_1fr] items-center gap-4"
          variant="form"
          showPasswordToggle
        />
        <FormText
          name={FORM_FIELD.CONFIRM_PASSWORD}
          label={FORM_LABEL[FORM_FIELD.CONFIRM_PASSWORD]}
          placeholder={FORM_PLACEHOLDER[FORM_FIELD.CONFIRM_PASSWORD]}
          type="password"
          className="w-full"
          wrapperClass="grid lg:grid-cols-[100px_1fr] items-center gap-4"
          variant="form"
          showPasswordToggle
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
    </React.Fragment>
  )
}
