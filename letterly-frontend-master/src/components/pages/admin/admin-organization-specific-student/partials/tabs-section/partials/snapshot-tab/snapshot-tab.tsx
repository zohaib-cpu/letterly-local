import { AddEnrollmentAction } from './partials/add-enrollment-action'
import { SnapshotTable } from './partials/snapshot-table'

export const SnapshotTab = () => {
  return (
    <div className="flex flex-col">
      <AddEnrollmentAction />
      <SnapshotTable />
    </div>
  )
}
