import React from 'react'
import { ViewError } from '@/components/common/view-error/view-error'
import { useFiltersContext } from '@/context/filters/filters-provider'
import { useAdminStudentNotes } from '@/services/query/useAdminStudentNotes'
import { Note } from './note'
import { ViewLoadingNotifications } from '@/components/common/view-loading/view-loading-notifications'
import Pagination from '@/components/common/pagination/pagination'
import { useOrganization } from '@/hooks/useOrganization'
import { useStudentId } from '@/hooks/useStudentId'

export const NotesList = () => {
  const { organization } = useOrganization()
  const { studentId } = useStudentId()
  const { page, setPage, take } = useFiltersContext()

  const { data, error, isError, isPending } = useAdminStudentNotes([
    organization,
    {
      studentId: studentId,
      page: page,
      take: take
    }
  ])

  if (isPending) {
    return <ViewLoadingNotifications count={take} />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <div className="flex flex-col gap-4">
      {data.rawData.data.map((note) => (
        // @ts-expect-error -- api
        <Note key={note.id} {...note} />
      ))}
      <Pagination
        currentPage={page}
        totalPages={data.totalPages}
        pageSize={take}
        totalRecords={data.totalRecords}
        onPageChange={(page) => setPage(page)}
      />
    </div>
  )
}
