import { Option } from '@/components/common/form/components/form-select'

export const createSelectOptionSafe = <T extends { id: number | string; [key: string]: any }>(
  source: T | undefined,
  labelKey: keyof T
): Option<T['id']> | undefined => {
  if (!source) return undefined

  return {
    id: source.id,
    value: source.id,
    label: String(source[labelKey])
  }
}
