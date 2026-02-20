import Banner from '@/components/common/banner/banner'
import { TablePrograms } from './partials/table-programs'
import { AddProgram } from './partials/programs-dialog/add-program'

export const AdminProgramManagement = () => {
  return (
    <>
      <Banner title="Program Management" />
      <AddProgram />
      <TablePrograms />
    </>
  )
}
