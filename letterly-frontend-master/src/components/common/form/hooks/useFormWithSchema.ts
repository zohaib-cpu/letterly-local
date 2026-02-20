import { yupResolver } from '@hookform/resolvers/yup'
import { useForm, UseFormProps, UseFormReturn } from 'react-hook-form'
import type Yup from 'yup'

export function useFormWithSchema<T extends Yup.AnyObjectSchema>(
  useFormProps: UseFormProps<Yup.Asserts<T>>,
  schema: T
): UseFormReturn<Yup.Asserts<T>> {
  return useForm({ ...useFormProps, resolver: yupResolver(schema) })
}
