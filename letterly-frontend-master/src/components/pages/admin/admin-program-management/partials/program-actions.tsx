import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import { EditProgram } from './programs-dialog/edit-program'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import Link from 'next/link'
import { ViewProgram } from './programs-dialog/view-program'
import { DeleteProgramDialog } from './programs-dialog/delete-program-dialog'
import { URL_PARAMS } from '@/data/url-params'
import { useScope } from '@/hooks/useScope'
import { Routes } from '@/data/routes'
import { ProgramDto } from '@/services/LetterlyApi'

const createQueryString = (programId: number) => {
  const params = new URLSearchParams()
  params.set(URL_PARAMS.PROGRAM_ID, String(programId))
  return params.toString()
}

export const ProgramActions = ({ data }: { data: ProgramDto }) => {
  const { currentScope } = useScope()

  return (
    <ActionsEllipsisDropdown>
      <EditProgram data={data} />
      <DropdownMenuItem>
        <Link href={`${currentScope}${Routes.ADMIN_COURSES}?${createQueryString(data.id)}`}>
          Go to Courses
        </Link>
      </DropdownMenuItem>
      <ViewProgram {...data} />
      <DeleteProgramDialog id={data.id} programName={data.programName} />
    </ActionsEllipsisDropdown>
  )
}
