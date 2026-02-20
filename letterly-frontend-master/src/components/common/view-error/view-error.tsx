import React, { PropsWithChildren } from 'react'
import { catchAxiosError } from 'utils/catch-axios-error'

export const ViewError: React.FC<PropsWithChildren<{ error: unknown }>> = (props) => {
  const { error } = props
  return <div className={'text-primary'}>{catchAxiosError(error)}</div>
}
