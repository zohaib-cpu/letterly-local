import React, { useRef } from 'react'
import { Controller, UseControllerProps, useFormContext } from 'react-hook-form'
import { FormItem, FormLabel } from '@/components/ui/form'
import TextEditor from '../../editor/text-editor'
import { Descendant } from 'slate'
import { CustomEditorOptions, EditorConfig, EditorMode } from '../../editor/types'
import { FeedbackKnowledgePointDto } from '@/services/LetterlyApi'
import {
  RetryFlags,
  RetryOption
} from '@/components/pages/coach/coach-dashboard/partials/assignments-dialogs/types'

interface FormTextEditorProps extends UseControllerProps, CustomEditorOptions {
  label?: string
  className?: string
  mode?: EditorMode
  editorHeight?: number
  config?: EditorConfig
  initialAIComments?: FeedbackKnowledgePointDto[]
  // AI retry props
  retryFlags?: RetryFlags
  retryOption?: RetryOption
  updatedAIComments?: FeedbackKnowledgePointDto[]
}

// Export editor ref type for use in submit handlers
export type FormTextEditorRef = {
  getValue: () => Descendant[]
}

export const FormTextEditor: React.FC<
  FormTextEditorProps & { editorRef?: React.RefObject<FormTextEditorRef> }
> = ({
  label,
  name,
  control,
  className,
  mode,
  editorHeight,
  config,
  customDefaultColors,
  initialAIComments,
  retryFlags,
  retryOption,
  updatedAIComments,
  editorRef
}) => {
  const form = useFormContext()
  const internalEditorRef = useRef<FormTextEditorRef>(null)
  const ref = editorRef || internalEditorRef

  return (
    <FormItem className={className}>
      {label && <FormLabel htmlFor={name}>{label}</FormLabel>}
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState: { error } }) => {
          const currentValue = field.value as Descendant[]

          return (
            <TextEditor
              ref={ref as any}
              editorHeight={editorHeight}
              initialValue={currentValue}
              onChange={(value) => {
                // Immediately update form value to ensure it's always in sync
                field.onChange(value)
                // Also use setValue to ensure the form state is updated
                form.setValue(name, value, { shouldDirty: true, shouldValidate: true })
                form.trigger(name)
              }}
              mode={mode}
              isError={!!error}
              config={config}
              customDefaultColors={customDefaultColors}
              initialAIComments={initialAIComments}
              retryFlags={retryFlags}
              retryOption={retryOption}
              updatedAIComments={updatedAIComments}
            />
          )
        }}
      />
    </FormItem>
  )
}
