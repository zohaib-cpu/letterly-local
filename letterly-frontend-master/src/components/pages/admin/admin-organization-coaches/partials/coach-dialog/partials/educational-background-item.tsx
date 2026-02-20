import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FormText } from '@/components/common/form/components/form-text'
import { FormNumber } from '@/components/common/form/components/form-number'
import { AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { Trash2 } from 'lucide-react'

interface EducationalBackgroundItemProps {
  index: number
  onRemove: () => void
}

export const EducationalBackgroundItem = ({ index, onRemove }: EducationalBackgroundItemProps) => {
  return (
    <Card className="p-4">
      <AccordionItem value={`education-${index}`}>
        <AccordionTrigger className="py-0 text-base">Education #{index + 1}</AccordionTrigger>
        <AccordionContent className="pt-4">
          <div className="space-y-4">
            <FormText
              label={FORM_LABEL[FORM_FIELD.EDUCATIONAL_SCHOOL]}
              name={`${FORM_FIELD.EDUCATIONAL_BACKGROUND}.${index}.${FORM_FIELD.EDUCATIONAL_SCHOOL}`}
              placeholder={FORM_PLACEHOLDER[FORM_FIELD.EDUCATIONAL_SCHOOL]}
              required
              wrapperClass="space-y-2"
              className="w-full"
            />
            <FormNumber
              name={`${FORM_FIELD.EDUCATIONAL_BACKGROUND}.${index}.${FORM_FIELD.EDUCATIONAL_GRADUATION_YEAR}`}
              label={FORM_LABEL[FORM_FIELD.EDUCATIONAL_GRADUATION_YEAR]}
              placeholder={FORM_PLACEHOLDER[FORM_FIELD.EDUCATIONAL_GRADUATION_YEAR]}
              required
              wrapperClass="space-y-2"
            />
            <Button
              type="button"
              variant="icon"
              onClick={onRemove}
              className="mt-2 mr-auto pl-0 gap-2"
            >
              <Trash2 /> Remove Education
            </Button>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Card>
  )
}
