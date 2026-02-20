import {
  AssignmentsTableProps,
  TableAssignments
} from '@/components/pages/coach/coach-class/partials/tabs-classtopic/partials/table-assignments'

export const TabClasstopic: React.FC<AssignmentsTableProps> = (props) => {
  return (
    <>
      {
        // Probably CR - missing in design
        /* <FiltersAssignments />*/
      }
      <TableAssignments {...props} />
    </>
  )
}
