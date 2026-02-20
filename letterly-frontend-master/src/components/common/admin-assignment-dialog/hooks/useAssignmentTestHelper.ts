import { useFormContext } from 'react-hook-form'
import {
  generateTestAssignmentData,
  isTestEnvironment
} from '@/utils/test-helpers/assignment-test-data'
import { FORM_FIELD } from '../consts'
import { AssignmentDialogFormData } from '../types'
import { useOrganization } from '@/hooks/useOrganization'
import { useFilters } from '@/services/query/useFilters'

export const useAssignmentTestHelper = () => {
  const { setValue, getValues } = useFormContext<AssignmentDialogFormData>()
  const { organization } = useOrganization()
  const { data: filtersData } = useFilters([{ organization }])

  const populateTestData = () => {
    // Only work in development environment
    if (!isTestEnvironment()) {
      return
    }

    const currentValues = getValues()
    const currentTitle = currentValues[FORM_FIELD.TITLE] || ''

    // Check if the current title contains "test" (case insensitive)
    if (!currentTitle.toLowerCase().includes('test')) {
      return
    }

    // Check if this is an edit scenario (has an ID or other existing data)
    const isEditMode = (currentValues as any).id || Object.keys(currentValues).length > 1

    // Don't run test helper in edit mode to avoid interfering with existing data
    if (isEditMode) {
      return
    }

    const testData = generateTestAssignmentData()

    // Helper function to set value only if current field is empty or undefined
    const setValueIfEmpty = (fieldName: keyof AssignmentDialogFormData, newValue: any) => {
      const currentValue = currentValues[fieldName]
      if (!currentValue || (typeof currentValue === 'string' && currentValue.trim() === '')) {
        setValue(fieldName, newValue)
        return true
      }
      return false
    }

    // Helper function to set value only if current field is null/undefined
    const setValueIfNull = (fieldName: keyof AssignmentDialogFormData, newValue: any) => {
      const currentValue = currentValues[fieldName]
      if (currentValue === null || currentValue === undefined) {
        setValue(fieldName, newValue)
        return true
      }
      return false
    }

    let fieldsPopulated = 0

    // Always replace the title field with a funny generated title (since it contains "test")
    setValue(FORM_FIELD.TITLE, testData.title)
    fieldsPopulated++
    if (setValueIfEmpty(FORM_FIELD.DESCRIPTION, testData.description)) fieldsPopulated++
    if (setValueIfEmpty(FORM_FIELD.INSTRUCTIONS, testData.instructions)) fieldsPopulated++

    // Set numeric fields only if they're empty or zero
    if (!currentValues[FORM_FIELD.ORDER] || currentValues[FORM_FIELD.ORDER] === 0) {
      setValue(FORM_FIELD.ORDER, testData.order)
      fieldsPopulated++
    }

    if (
      !currentValues[FORM_FIELD.TURN_AROUND_TIME] ||
      currentValues[FORM_FIELD.TURN_AROUND_TIME] === 0
    ) {
      setValue(FORM_FIELD.TURN_AROUND_TIME, testData.turnAroundTime)
      fieldsPopulated++
    }

    // Set dropdown fields only if they're null/undefined
    if (setValueIfNull(FORM_FIELD.TOTAL_ROUNDS, testData.totalRounds)) fieldsPopulated++

    // Set boolean fields only if they're undefined (but allow false values)
    if (currentValues[FORM_FIELD.PUBLISHING_ALLOWED] === undefined) {
      setValue(FORM_FIELD.PUBLISHING_ALLOWED, testData.publishingAllowed)
      fieldsPopulated++
    }

    if (currentValues[FORM_FIELD.ASSIGNMENT_ACTIVE] === undefined) {
      setValue(FORM_FIELD.ASSIGNMENT_ACTIVE, testData.assignmentActive)
      fieldsPopulated++
    }

    // Set date and time fields only if they're null/undefined
    if (setValueIfNull(FORM_FIELD.DUE_DATE, testData.dueDate)) fieldsPopulated++

    // Always set the due time to ensure it gets populated with the correct format
    setValue(FORM_FIELD.DUE_DATE_TIME, testData.dueTime, {
      shouldValidate: true,
      shouldDirty: true
    })
    fieldsPopulated++

    // Try setting it directly on the DOM element as well to ensure the UI updates
    setTimeout(() => {
      const timeInput = document.querySelector(
        `input[name="${FORM_FIELD.DUE_DATE_TIME}"]`
      ) as HTMLInputElement
      if (timeInput) {
        timeInput.value = testData.dueTime
        timeInput.dispatchEvent(new Event('change', { bubbles: true }))
        timeInput.dispatchEvent(new Event('input', { bubbles: true }))
      }
    }, 100)

    // Set assignment classification and difficulty level using real API data
    if (filtersData?.assignmentClassificationSelectOption?.length) {
      const randomClassification =
        filtersData.assignmentClassificationSelectOption[
          Math.floor(Math.random() * filtersData.assignmentClassificationSelectOption.length)
        ]
      if (setValueIfNull(FORM_FIELD.ASSIGNMENT_CLASSIFICATION, randomClassification)) {
        fieldsPopulated++
        console.log('Test Helper: Set assignment classification to:', randomClassification)
      }
    }

    if (filtersData?.readingDifficutyLevelSelectOption?.length) {
      const randomDifficulty =
        filtersData.readingDifficutyLevelSelectOption[
          Math.floor(Math.random() * filtersData.readingDifficutyLevelSelectOption.length)
        ]
      if (setValueIfNull(FORM_FIELD.DIFFICULTY_LEVEL, randomDifficulty)) {
        fieldsPopulated++
        console.log('Test Helper: Set difficulty level to:', randomDifficulty)
      }
    }

    // Keep existing class and class topic selections - never override these
    const preservedFields = []
    if (currentValues.class) preservedFields.push('class')
    if (currentValues.class_topic) preservedFields.push('class_topic')
    if (currentValues.assignment_type) preservedFields.push('assignment_type')

    const finalValues = getValues()
    console.log('Test Helper: Assignment form populated with test data:', {
      fieldsPopulated,
      preservedFields,
      title: testData.title,
      description: testData.description.substring(0, 50) + '...',
      dueDate: testData.dueDate.toLocaleDateString(),
      dueTime: testData.dueTime,
      assignmentClassification:
        finalValues[FORM_FIELD.ASSIGNMENT_CLASSIFICATION]?.label || 'Not set',
      difficultyLevel: finalValues[FORM_FIELD.DIFFICULTY_LEVEL]?.label || 'Not set'
    })
  }

  return {
    populateTestData,
    isTestEnvironment: isTestEnvironment()
  }
}
