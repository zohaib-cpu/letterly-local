import { TableCell, TableRow } from '@/components/ui/table'
import { AdminPaymentDto } from '@/services/LetterlyApi'
import { cn } from '@/utils/cn'
import { AnimatePresence, motion } from 'framer-motion'

interface BillingExpandedProps {
  subRows?: Pick<AdminPaymentDto, 'userCourses'>[]
}

const MotionTableRow = motion(TableRow)

export const BillingHistoryExpanded: React.FC<BillingExpandedProps> = ({ subRows }) => {
  if (!subRows?.length) return null

  return (
    <AnimatePresence>
      {subRows.map((subRow, index) => (
        <MotionTableRow
          // @ts-expect-error -- type
          key={`${subRow.id}`}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{
            duration: 0.2,
            delay: index * 0.05,
            ease: 'easeInOut'
          }}
          className={cn({
            'border-b-0': index !== subRows.length - 1
          })}
        >
          <TableCell />
          <TableCell />
          <TableCell />
          {/* @ts-expect-error - type */}
          <TableCell>${subRow.costChargedUSD}</TableCell>
          <TableCell />
          {/* @ts-expect-error - type */}
          <TableCell>{subRow?.course?.courseName}</TableCell>
        </MotionTableRow>
      ))}
    </AnimatePresence>
  )
}
