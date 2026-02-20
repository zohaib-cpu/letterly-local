import { CustomElement, CustomText } from 'components/common/editor/types'

export type SlateDescendant = CustomElement | CustomText

export const isSlateDescendantArray = (value: unknown): value is SlateDescendant[] => {
  return (
    Array.isArray(value) &&
    value.every(
      (item) => typeof item === 'object' && item !== null && ('type' in item || 'text' in item)
    )
  )
}
