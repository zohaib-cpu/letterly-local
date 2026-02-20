import React from 'react'
import { Mail } from 'lucide-react'
import { Badge } from '../../../../../../ui/badge'
import { AccordionContent, AccordionItem, AccordionTrigger } from '../../../../../../ui/accordion'
import { getBadgeVariant } from '../../../../../../../utils/get-badge-variant'
import { format } from 'date-fns'
import { EmailDto } from '../../../../../../../services/LetterlyApi'

export const EmailActivityItem: React.FC<EmailDto> = (props) => {
  const { id, emailTemplate, processingDateTime, distributionString, createdByUser } = props

  return (
    <AccordionItem
      value={String(id)}
      className="border border-gray-200 py-4 px-3 rounded-lg bg-white"
    >
      <AccordionTrigger className="hover:no-underline flex flex-row-reverse gap-4 py-0">
        <div className="flex items-center w-full gap-4">
          <div className="bg-primary-50 h-6 w-6 flex items-center justify-center rounded-md">
            <Mail size={16} className="text-primary" />
          </div>
          <div className="flex-grow text-left">
            {/* @ts-expect-error - api types */}
            <p className="text-xs text-secondary-800">{emailTemplate.subject}</p>
            <p className="text-xs">{format(processingDateTime, 'd/M/yyyy h:mma')}</p>
          </div>
          <Badge
            variant={getBadgeVariant(
              // @ts-expect-error - missing api types
              createdByUser?.userType.userType
            )}
            size="menu"
          >
            {
              // @ts-expect-error - missing api types
              createdByUser?.userType.userType
            }
          </Badge>
        </div>
      </AccordionTrigger>
      <AccordionContent>
        <div className="mt-2 text-xs text-secondary-800">
          <p className="text-xs mb-1">Email Content:</p>
          <div dangerouslySetInnerHTML={{ __html: distributionString }} />
        </div>
      </AccordionContent>
    </AccordionItem>
  )
}
