import { useState, useEffect, useRef } from 'react'
import { useFormContext } from 'react-hook-form'

interface UseAccordionErrorHandlerResult {
  values: string[]
  setValues: (value: string[]) => void
}

export const useAccordionErrorHandler = (
  accordionToFieldsMap: Record<string, string[]>,
  defaultValue: string[] | string | undefined = []
): UseAccordionErrorHandlerResult => {
  const { formState } = useFormContext()
  const initialValues = Array.isArray(defaultValue)
    ? defaultValue
    : defaultValue
      ? [defaultValue]
      : []

  const [open, setOpen] = useState<string[]>(initialValues)

  const userClosedSections = useRef<Set<string>>(new Set())

  const hasError = (field: string): boolean => {
    if (!formState.errors) return false

    // Wildcard for react-hook-form elements
    if (field.endsWith('.*')) {
      const arrayField = field.replace('.*', '')
      return !!formState.errors[arrayField]
    }

    if (field.includes('.')) {
      let current: any = formState.errors
      for (const part of field.split('.')) {
        if (!current || !current[part]) return false
        current = current[part]
      }
      return true
    }

    return !!formState.errors[field]
  }

  const handleValueChange = (newValues: string[]) => {
    const closedSections = open.filter((section) => !newValues.includes(section))

    closedSections.forEach((section) => {
      userClosedSections.current.add(section)
    })

    setOpen(newValues)
  }

  useEffect(() => {
    if (!formState.isSubmitted && Object.keys(formState.errors).length === 0) return

    const sectionsWithErrors: string[] = []

    for (const [sectionId, fields] of Object.entries(accordionToFieldsMap)) {
      const hasAnyError = fields.some(hasError)

      if (hasAnyError && !open.includes(sectionId) && !userClosedSections.current.has(sectionId)) {
        sectionsWithErrors.push(sectionId)
      }
    }

    if (sectionsWithErrors.length > 0) {
      setOpen((prev) => [...prev, ...sectionsWithErrors])
    }
  }, [formState.errors, accordionToFieldsMap, open, formState.isSubmitted])

  return {
    values: open,
    setValues: handleValueChange
  }
}
