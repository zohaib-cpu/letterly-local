import { useFieldArray, useFormContext } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { FormText } from '@/components/common/form/components/form-text'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { Plus, Trash } from 'lucide-react'

/**
 * Dynamic array input component for "What You'll Learn" field.
 * Allows adding/removing learning objectives with validation (min 1, max 10 items).
 */
export const WhatYoullLearnInput = () => {
  const form = useFormContext()
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: FORM_FIELD.WHAT_YOULL_LEARN
  })

  const handleAdd = () => {
    if (fields.length < 10) {
      append('')
    }
  }

  const handleRemove = (index: number) => {
    if (fields.length > 1) {
      remove(index)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">
            {FORM_LABEL[FORM_FIELD.WHAT_YOULL_LEARN]} <span className="text-red-500">*</span>
          </label>
          <p className="text-xs text-gray-500">Minimum 1 item, maximum 10 items</p>
        </div>
        <Button
          type="button"
          variant="outlined"
          onClick={handleAdd}
          disabled={fields.length >= 10}
          className="flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Add Learning Objective
        </Button>
      </div>

      <div className="space-y-3 border rounded-lg p-4">
        {fields.map((field, index) => (
          <div key={field.id} className="flex gap-3 items-start">
            <FormText
              name={`${FORM_FIELD.WHAT_YOULL_LEARN}.${index}`}
              placeholder={FORM_PLACEHOLDER[FORM_FIELD.WHAT_YOULL_LEARN]}
              required
              wrapperClass="space-y-2 flex-1"
              className="w-full"
            />
            <Button
              type="button"
              variant="ghost"
              onClick={() => handleRemove(index)}
              disabled={fields.length <= 1}
              className="self-center hover:text-primary"
            >
              <Trash className="h-4 w-4 hover:text-current" />
            </Button>
          </div>
        ))}
        {fields.length === 0 && (
          <p className="text-sm text-gray-500 text-center py-4">
            No learning objectives added. Click "Add Learning Objective" to add one.
          </p>
        )}
      </div>
    </div>
  )
}
