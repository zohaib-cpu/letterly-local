import { useFieldArray } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Accordion } from '@/components/ui/accordion'
import { FORM_FIELD } from '../consts'
import { EducationalBackgroundItem } from './educational-background-item'
import React, { useState } from 'react'

export const EducationalBackgroundSection = () => {
  const { fields, append, remove } = useFieldArray({
    name: FORM_FIELD.EDUCATIONAL_BACKGROUND
  })

  const [expandedItems, setExpandedItems] = useState<string[]>([])

  const handleAddEducation = () => {
    append({
      [FORM_FIELD.EDUCATIONAL_SCHOOL]: '',
      [FORM_FIELD.EDUCATIONAL_GRADUATION_YEAR]: 0
    })
    const newIndex = fields.length
    setExpandedItems((prev) => [...prev, `education-${newIndex}`])
  }

  const handleRemove = (index: number) => {
    remove(index)
    setExpandedItems((prev) => prev.filter((item) => item !== `education-${index}`))
  }

  return (
    <React.Fragment>
      <div className="flex justify-between gap-4">
        <div className="flex flex-col">
          <p className="text-base">Education Background</p>
          <p className="text-xs mb-4">List your previous schools, beginning with the most recent</p>
        </div>
        <Button type="button" onClick={handleAddEducation}>
          + Add Education
        </Button>
      </div>
      <Accordion
        type="multiple"
        className="space-y-4 mb-4"
        value={expandedItems}
        onValueChange={setExpandedItems}
      >
        {fields.map((field, index) => (
          <EducationalBackgroundItem
            key={field.id}
            index={index}
            onRemove={() => handleRemove(index)}
          />
        ))}
      </Accordion>
    </React.Fragment>
  )
}
