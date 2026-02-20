import React from 'react'
import { useFormContext } from 'react-hook-form'
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form'
import { cn } from '@/utils/cn'
import dynamic from 'next/dynamic'

const CodeEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false })

interface FormCSSEditorProps {
  name: string
  label?: string
  required?: boolean
  wrapperClass?: string
  editorClass?: string
  height?: string
  customOnChange?: (value: string) => void
}

export const FormCSSEditor = ({
  name,
  label,
  required = false,
  wrapperClass,
  editorClass,
  height = '400px',
  customOnChange
}: FormCSSEditorProps) => {
  const form = useFormContext()

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => {
        const handleChange = (value: string | undefined) => {
          field.onChange(value || '')

          if (customOnChange) {
            customOnChange(value || '')
          }
        }

        return (
          <FormItem className={wrapperClass}>
            {label && (
              <FormLabel>
                {label}
                {required && '*'}
              </FormLabel>
            )}
            <FormControl>
              <div
                className={cn('w-full border rounded-md overflow-hidden', editorClass)}
                style={{ height }}
              >
                <CodeEditor
                  height="100%"
                  language="css"
                  value={field.value || ''}
                  onChange={handleChange}
                  options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    lineNumbers: 'on',
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    folding: true,
                    renderLineHighlight: 'all'
                  }}
                />
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )
      }}
    />
  )
}
