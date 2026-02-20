import { useFormContext, useWatch } from 'react-hook-form'
import { Button } from '../../../../ui/button'
import { FormText } from '../../../form/components/form-text'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { useIsPromoCodeApplied } from '../hooks/useIsPromoCodeApplied'
import { useSubmitTogglePromoCode } from '../hooks/useSubmitTogglePromoCode'

export const InputPromoCode = () => {
  const handleSubmit = useSubmitTogglePromoCode()
  const { promoCodeInParam } = useIsPromoCodeApplied()
  const isPromoCodeInParam = Boolean(promoCodeInParam)
  const { control } = useFormContext()
  const promoCode = useWatch({
    control,
    name: FORM_FIELD.PROMO_CODE
  })

  return (
    <div className="flex flex-row items-end space-x-4">
      <FormText
        name={FORM_FIELD.PROMO_CODE}
        label={FORM_LABEL[FORM_FIELD.PROMO_CODE]}
        placeholder={FORM_PLACEHOLDER[FORM_FIELD.PROMO_CODE]}
        variant="form"
        wrapperClass="space-y-2"
        disabled={isPromoCodeInParam}
      />
      <div>
        <Button
          onClick={() => handleSubmit(!isPromoCodeInParam ? 'apply' : 'remove')}
          className="mb-1"
          disabled={!promoCode}
        >
          {!isPromoCodeInParam ? 'Apply code' : 'Remove code'}
        </Button>
      </div>
    </div>
  )
}
