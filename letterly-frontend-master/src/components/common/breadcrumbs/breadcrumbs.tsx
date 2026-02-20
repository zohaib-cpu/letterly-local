'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import { useGenerateBreadcrumbs } from 'components/common/breadcrumbs/hooks/useGenerateBreadcrumbs'

export const Breadcrumbs = () => {
  const pathname = usePathname()
  const breadcrumbs = useGenerateBreadcrumbs()

  // Hide default breadcrumbs on assignment pages (custom breadcrumbs will be shown)
  if (
    pathname?.includes('/student/assignments/lesson/') ||
    pathname?.includes('/student/assignments/essay/') ||
    pathname?.includes('/student/assignments/worksheet/') ||
    pathname?.includes('/student/assignments/recording/')
  ) {
    return null
  }

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {breadcrumbs.map(
          (crumb, index) =>
            crumb.isVisible && (
              <BreadcrumbItem key={crumb.href}>
                {index === breadcrumbs.length - 1 ? (
                  crumb.label
                ) : (
                  <>
                    <Link href={crumb.href}>{crumb.label}</Link>
                    <BreadcrumbSeparator />
                  </>
                )}
              </BreadcrumbItem>
            )
        )}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
