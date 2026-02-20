import { ViewError } from '@/components/common/view-error/view-error'

import { TableCell, TableRow } from '@/components/ui/table'
import { useOrganization } from '@/hooks/useOrganization'
import { AdminStudentDto, CoachDto } from '@/services/LetterlyApi'
import { useAdminStudentSiblings } from '@/services/query/useAdminStudentSiblings'
import { cn } from '@/utils/cn'

import { format } from 'date-fns'
import { AnimatePresence, motion } from 'framer-motion'
import { Flag } from 'lucide-react'
import { StudentActions } from './student-actions'
import { Skeleton } from '@/components/ui/skeleton'
import { StatusBadge } from '@/components/common/status-badge/status-badge'

interface SiblingsExpanded {
  id: Pick<AdminStudentDto, 'id'>
}

const MotionTableRow = motion.create(TableRow)

export const SiblingsExpanded: React.FC<SiblingsExpanded> = ({ id }) => {
  const { organization } = useOrganization()
  const { data, isPending, isError, error } = useAdminStudentSiblings([String(id), organization])

  if (isPending) {
    return (
      <TableRow>
        {[...Array(10)].map((_, j) => (
          <TableCell key={j}>
            <Skeleton className="h-8" />
          </TableCell>
        ))}
      </TableRow>
    )
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <AnimatePresence>
      {/* @ts-expect-error -- check this */}
      {data.rawData.map((item, index) => (
        <MotionTableRow
          key={`sibling-${item.id}`}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{
            duration: 0.2,
            delay: index * 0.05,
            ease: 'easeInOut'
          }}
          className={cn('bg-gray-100', {
            // @ts-expect-error -- check this
            'border-b-0': index !== data.rawData.length - 1
          })}
        >
          <TableCell>{item.tutoringClassAssigned && <Flag />}</TableCell>
          <TableCell>{item.firstName}</TableCell>
          <TableCell>{item.lastName}</TableCell>
          <TableCell>{item.age}</TableCell>
          <TableCell>
            {!item.coaches?.length ? (
              '-'
            ) : (
              <div className="flex flex-col gap-1">
                {(item.coaches as CoachDto[]).map((coach) => (
                  <div key={coach.id}>{coach.fullUserName}</div>
                ))}
              </div>
            )}
          </TableCell>
          <TableCell />
          <TableCell>
            {item.household?.householdName ? (
              <div className="flex flex-col">
                <span>{item.household?.householdName}</span>
                <span className="text-gray-500">Sibling</span>
              </div>
            ) : (
              <></>
            )}
          </TableCell>
          <TableCell>
            <div className="flex flex-col">
              <div>{format(new Date(item.createdAt), 'MM/dd/yyyy')}</div>
              <div>{format(new Date(item.createdAt), 'h:mm a')}</div>
            </div>
          </TableCell>
          <TableCell>
            <StatusBadge
              userLinkStatusId={item?.userLinkStatus?.id}
              fallbackActive={item?.active}
            />
          </TableCell>
          <TableCell>
            <StudentActions data={item} />
          </TableCell>
        </MotionTableRow>
      ))}
    </AnimatePresence>
  )
}
