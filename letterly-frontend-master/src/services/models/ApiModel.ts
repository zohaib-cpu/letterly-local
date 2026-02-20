import { UseQueryOptions, UseQueryResult } from '@tanstack/react-query'
import { api } from 'services/api'

export class ApiModel<T extends (typeof api)[keyof typeof api]> {
  // @ts-expect-error Tricky! This allows to infer the T type
  protected ___type: T
  constructor(protected readonly resource: Awaited<ReturnType<T>>) {}
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AbstractConstructorParameters<T> = T extends abstract new (...args: infer P) => any ? P : never
export type ApiModelParams<T extends (typeof api)[keyof typeof api]> =
  AbstractConstructorParameters<typeof ApiModel<T>>

export type ApiQueryHook<TKey extends string, TModel, TError = unknown> =
  TModel extends ApiModel<infer TApiCallback>
    ? (
        queryParams: Parameters<TApiCallback>,
        options?: Omit<
          UseQueryOptions<
            Awaited<ReturnType<TApiCallback>>,
            TError,
            TModel,
            [TKey, ...Parameters<TApiCallback>]
          >,
          'queryKey' | 'queryFn'
        >
      ) => UseQueryResult<TModel, TError>
    : never
