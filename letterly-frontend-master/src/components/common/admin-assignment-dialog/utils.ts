import { DocumentTagTypeDto } from '@/services/LetterlyApi'

export const mapTagValueByFieldType = (
  tag: DocumentTagTypeDto,
  existingValue: string,
  disabled?: boolean
) => {
  if (tag.fieldType?.fieldType === 'Select' && !disabled) {
    // @ts-expect-error - check types
    const foundValue = tag.arrayValues?.find((v) => v.documentTagValue === existingValue)
    return foundValue
      ? // @ts-expect-error - type missmatch
        { id: foundValue.id, value: foundValue.id, label: existingValue }
      : undefined
  }

  if (tag.fieldType?.fieldType === 'Image Upload' && !disabled) {
    return {
      filesToUpload: [],
      filesToRemove: [],
      initialFiles: existingValue ? [Number(existingValue)] : undefined
    }
  }

  if (tag.fieldType?.fieldType === 'Switch' && !disabled) {
    return JSON.parse(existingValue)
  }

  return existingValue
}
