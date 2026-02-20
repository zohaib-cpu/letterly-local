import React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import Link from 'next/link'
import { cn } from '@/utils/cn'
import { Routes } from '@/data/routes'
import { slugify } from '@/utils/slugify'
import { URL_PARAMS } from '@/data/url-params'
import { useOrganization } from '@/hooks/useOrganization'
import { StudentRelation } from '../../../services/models/ParentChildrenModel'

const classBoxVariants = cva('bg-white relative rounded-lg border border-gray-200', {
  variants: {
    orientation: {
      vertical: 'flex flex-col',
      horizontal: 'flex flex-row'
    }
  },
  defaultVariants: {
    orientation: 'vertical'
  }
})

export type StudentBoxProps = VariantProps<typeof classBoxVariants> & StudentRelation

export default function StudentBox({ orientation = 'vertical', ...props }: StudentBoxProps) {
  const { organization } = useOrganization()
  const { studentId, firstName, lastName, email } = props
  const studentFullName = `${firstName}-${lastName}`

  const isVertical = orientation === 'vertical'

  return (
    <div className={classBoxVariants({ orientation })}>
      <Link
        href={`/${organization}${Routes.PARENT_DASHBOARD}/${slugify(studentFullName)}?${URL_PARAMS.STUDENT_ID}=${studentId}`}
        className={cn('absolute inset-0 z-10 rounded-lg')}
        aria-label={studentFullName}
      />
      <div className={cn('p-4 relative', !isVertical && 'flex-grow')}>
        <p className="text-sm text-gray-950 font-semibold line-clamp-1">
          {firstName} {lastName}
        </p>
        <p className="mt-[5px] text-sm line-clamp-2">{email}</p>
      </div>
    </div>
  )
}
