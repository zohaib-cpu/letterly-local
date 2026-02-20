import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FormProvider } from 'react-hook-form'
import { PROMO_CODE_SCHEMA } from '../schemas'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { DialogClose } from '@/components/ui/dialog'
import { useSubmitCreatePromoCode } from '../hooks/useSubmitCreatePromoCode'
import { PromoCodeDialogProps } from '../types'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { PromoCodeExtendedDto } from '@/services/LetterlyApi'
import { createSelectOptionSafe } from '@/utils/create-select-option-safe'
import { FormText } from '@/components/common/form/components/form-text'
import { FormDatePicker } from '@/components/common/form/components/form-date-picker'
import { FormNumber } from '@/components/common/form/components/form-number'
import { CourseSelect } from './course-select'
import { FormSwitch } from '@/components/common/form/components/form-switch'
import { useSubmitUpdatePromoCode } from '../hooks/useSubmitUpdatePromoCode'
import { DeletePromoCodeDialog } from '../delete-promo-code-dialog'

export const PromoCodeDialog = ({ isEdit }: PromoCodeDialogProps) => {
  const { dialogData, handleClose } = useDialogContext<PromoCodeExtendedDto>()
  const {
    active,
    discountPercentage,
    discountValue,
    course,
    promoCode,
    validStartDate,
    validEndDate,
    id
  } = dialogData
  const submitCreate = useSubmitCreatePromoCode()
  const submitUpdate = useSubmitUpdatePromoCode()

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        [FORM_FIELD.ACTIVE]: active ?? false,
        [FORM_FIELD.DISCOUNT_PERCENTAGE]: discountPercentage ?? '',
        [FORM_FIELD.DISCOUNT_VALUE]: discountValue ?? '',
        [FORM_FIELD.COURSE]: createSelectOptionSafe(course, 'courseName'),
        [FORM_FIELD.PROMO_CODE]: promoCode ?? '',
        [FORM_FIELD.VALID_END_DATE]: validEndDate ? new Date(validEndDate) : undefined,
        [FORM_FIELD.VALID_START_DATE]: validStartDate ? new Date(validStartDate) : undefined
      }
    },
    PROMO_CODE_SCHEMA
  )

  const onSubmit = form.handleSubmit(isEdit ? submitUpdate : submitCreate)

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex gap-4 flex-col">
        <div className="grid grid-cols-2 gap-4">
          <FormText
            label={FORM_LABEL[FORM_FIELD.PROMO_CODE]}
            name={FORM_FIELD.PROMO_CODE}
            placeholder={FORM_PLACEHOLDER[FORM_FIELD.PROMO_CODE]}
            required
            wrapperClass="space-y-2"
            className="w-full"
          />
          <CourseSelect />
          <FormNumber
            label={FORM_LABEL[FORM_FIELD.DISCOUNT_PERCENTAGE]}
            placeholder={FORM_PLACEHOLDER[FORM_FIELD.DISCOUNT_PERCENTAGE]}
            name={FORM_FIELD.DISCOUNT_PERCENTAGE}
            wrapperClass="space-y-2"
            min={0}
            max={100}
          />
          <FormNumber
            label={FORM_LABEL[FORM_FIELD.DISCOUNT_VALUE]}
            placeholder={FORM_PLACEHOLDER[FORM_FIELD.DISCOUNT_VALUE]}
            name={FORM_FIELD.DISCOUNT_VALUE}
            wrapperClass="space-y-2"
            min={0}
          />
          <FormDatePicker
            label={FORM_LABEL[FORM_FIELD.VALID_START_DATE]}
            name={FORM_FIELD.VALID_START_DATE}
          />
          <FormDatePicker
            label={FORM_LABEL[FORM_FIELD.VALID_END_DATE]}
            name={FORM_FIELD.VALID_END_DATE}
          />
          <FormSwitch label={FORM_LABEL[FORM_FIELD.ACTIVE]} name={FORM_FIELD.ACTIVE} />
        </div>
        <div className="flex justify-end gap-4">
          {isEdit && (
            <DeletePromoCodeDialog
              id={Number(id)}
              variant="button"
              onClose={handleClose}
              promoCode={promoCode}
            />
          )}
          <DialogClose asChild>
            <Button variant="outlined" type="button">
              Cancel
            </Button>
          </DialogClose>
          <SubmitButton>{isEdit ? 'Update Promo Code' : 'Add Promo Code'}</SubmitButton>
        </div>
      </form>
    </FormProvider>
  )
}
