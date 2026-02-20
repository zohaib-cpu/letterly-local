'use client'
import { Spinner } from '../spinner/spinner'

export function Loading() {
  return (
    <div className="fixed right-[30px] bottom-[30px]">
      <Spinner />
    </div>
  )
}
