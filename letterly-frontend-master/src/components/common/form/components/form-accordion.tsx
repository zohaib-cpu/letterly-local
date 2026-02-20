import React, { ReactNode } from 'react'
import { Accordion } from '@/components/ui/accordion'
import { useAccordionErrorHandler } from '@/components/common/form/components/hooks/useAccordionErrorHandler'

interface FormAccordionProps {
  fieldToAccordionMap: Record<string, string[]>
  defaultValue?: string | undefined
  children: ReactNode
  className?: string
}

export const FormAccordion: React.FC<FormAccordionProps> = ({
  fieldToAccordionMap,
  defaultValue = [],
  children,
  className = ''
}) => {
  const { values, setValues } = useAccordionErrorHandler(fieldToAccordionMap, defaultValue)
  return (
    <Accordion onValueChange={setValues} type="multiple" className={className} value={values}>
      {children}
    </Accordion>
  )
}
