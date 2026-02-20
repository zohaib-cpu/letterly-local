import { Routes } from '@/data/routes'
import { URL_PARAMS } from '@/data/url-params'
import { useScope } from '@/hooks/useScope'
import Link from 'next/link'

export const StudentsLink = ({ id }: { id: number }) => {
  const { currentScope } = useScope()

  const params = new URLSearchParams({
    [URL_PARAMS.PAGE]: '1',
    [URL_PARAMS.ASSIGNMENT_IDS]: JSON.stringify([id])
  })

  return (
    <Link href={`${currentScope}${Routes.ADMIN_STUDENTS}?${params}`} className="w-full">
      Show Students
    </Link>
  )
}
