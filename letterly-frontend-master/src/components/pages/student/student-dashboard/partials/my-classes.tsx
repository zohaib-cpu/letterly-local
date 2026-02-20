import { ViewError } from 'components/common/view-error/view-error'
import ClassBox from '@/components/common/class-box/class-box'
import { useOrganization } from 'hooks/useOrganization'
import { useParentChildDetails } from '../../../../../hooks/useParentChildDetails'
import { useScope } from '../../../../../hooks/useScope'

import { Routes } from '@/data/routes'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ViewLoadingClasses } from '@/components/common/view-loading/view-loading-classes'
import { useStudentClassesMenu } from '@/services/query/useStudentClassesMenu'

export default function MyClasses() {
  const { organization } = useOrganization()
  const { currentScope, isParentScope } = useScope()
  const { parentHeaders } = useParentChildDetails()
  const { data, isPending, isError, error } = useStudentClassesMenu([
    organization,
    {
      headers: parentHeaders
    }
  ])

  if (isPending) {
    return (
      <ViewLoadingClasses
        itemsCount={2}
        size="medium"
        className="mt-4 grid grid-cols-1 md:grid-cols-1 gap-5"
      />
    )
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <section>
      <div className="flex gap-4 justify-between items-start flex-wrap mb-3">
        <h2 className="text-base font-bold">My Classes</h2>
        <Button variant="secondary" size="secondary">
          <Link href={`${currentScope}${Routes.CURRENT_SCOPE_CLASSROOM}`}>See All Classes</Link>
        </Button>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-5">
        {data.rawData.map((el) => {
          return (
            <ClassBox
              currentScope={currentScope}
              isButtonDisabled={isParentScope}
              key={el.id}
              orientation="horizontal"
              {...el}
            />
          )
        })}
      </div>
    </section>
  )
}
