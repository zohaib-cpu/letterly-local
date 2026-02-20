import { RowData } from '@tanstack/table-core'

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'form-widget': any
      'sharing-options-widget': any
      'referral-url-widget': any
      'progress-tracking-widget': any
    }
  }
  interface Window {
    gtag: any
    google_tag_manager: any
    dataLayer: any
    tidioChatApi?: {
      show: () => void
      hide: () => void
      open: () => void
      close: () => void
      on: (event: string, callback: () => void) => void
    }
    ViralLoops: {
      getCampaign: any
    }
    dataLayer: any
    google?: {
      accounts: {
        id: {
          initialize: (config: {
            client_id: string
            callback: (response: { credential: string }) => void
            auto_select?: boolean
            cancel_on_tap_outside?: boolean
          }) => void
          prompt: (callback?: (notification: any) => void) => void
          renderButton: (
            element: HTMLElement,
            config: {
              theme?: 'outline' | 'filled_blue' | 'filled_black'
              size?: 'large' | 'medium' | 'small'
              type?: 'standard' | 'icon'
              shape?: 'rectangular' | 'pill' | 'circle' | 'square'
              text?: 'signin_with' | 'signup_with' | 'continue_with' | 'signin'
              logo_alignment?: 'left' | 'center'
              width?: string | number
              locale?: string
            }
          ) => void
          disableAutoSelect: () => void
          cancel: () => void
        }
        oauth2?: {
          initTokenClient: (config: {
            client_id: string
            scope: string
            prompt?: string | 'none' | 'consent' | 'select_account'
            callback?: (response: {
              access_token?: string
              error?: string
              error_description?: string
              error_uri?: string
              state?: string
            }) => void
            error_callback?: (error: { type: string; message: string }) => void
            state?: string
            enable_granular_consent?: boolean
            include_granted_scopes?: boolean
            hosted_domain?: string
            hint?: string
            hd?: string
          }) => {
            requestAccessToken: (overrideConfig?: {
              prompt?: string
              hint?: string
              state?: string
            }) => void
          }
          hasGrantedAnyScope: (accessToken: string, ...scopes: string[]) => boolean
          hasGrantedAllScopes: (accessToken: string, ...scopes: string[]) => boolean
          revoke: (accessToken: string, callback?: () => void) => void
        }
      }
    }
  }
}

declare module '@tanstack/react-table' {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends RowData, TValue> {
    filterType?: 'date' | 'select' | 'text' | 'range' | 'selectDropdown' | 'boolean'
    filterLabel?: string
    wholeRowClickable?: boolean
    rowClassName?: string
    hidden?: boolean
  }
}

declare module '@tanstack/react-query' {
  export type HookSuspenseQueryOptions<
    Key extends string,
    Params extends Array<unknown>,
    TQueryFnData,
    TData,
    TError = unknown
  > = Omit<
    ReactSuspenseQueryUseQueryOptions<TQueryFnData, TError, TData, [Key, ...Params]>,
    'queryKey' | 'queryFn'
  >

  export type HookQueryOptions<
    Key extends string,
    Params extends Array<unknown>,
    TQueryFnData,
    TData,
    TError = unknown
  > = Omit<
    ReactQueryUseQueryOptions<TQueryFnData, TError, TData, [Key, ...Params]>,
    'queryKey' | 'queryFn'
  >

  export type HookInfiniteQueryOptions<
    Key extends string,
    Params extends Array<unknown>,
    TQueryFnData,
    TData,
    TQueryData,
    TPageParam,
    TError = unknown
  > = Omit<
    ReactQueryUseInfiniteQueryOptions<
      TQueryFnData,
      TError,
      TData,
      TQueryData,
      [Key, ...Params],
      TPageParam
    >,
    'queryKey' | 'queryFn'
  >

  export type HookMutationOptions<Params extends Array<unknown>, Data> = Omit<
    ReactQueryUseMutationOptions<Data, unknown, Params>,
    'mutationKey' | 'mutationFn'
  >
}
