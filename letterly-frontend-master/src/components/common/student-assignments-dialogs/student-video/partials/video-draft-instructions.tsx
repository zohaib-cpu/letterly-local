import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'
import { StepsDetails } from '../../partials/steps-details'
import { ScrollArea } from '@/components/ui/scroll-area'
import { RichTextDisplay } from '@/components/common/rich-text-display/rich-text-display'
import { useIsAdmin } from '@/hooks/useIsAdmin'

interface VideoDraftInstructionsProps {
  assignmentInstructions?: string
  contentRef: React.RefObject<HTMLDivElement>
  isMaximizedEditor: boolean
}

export const VideoDraftInstructions: React.FC<VideoDraftInstructionsProps> = ({
  assignmentInstructions,
  contentRef,
  isMaximizedEditor
}) => {
  const isAdmin = useIsAdmin()

  if (!assignmentInstructions) return null

  return (
    <div ref={contentRef} className="space-y-4">
      {!isMaximizedEditor && !isAdmin && (
        <div className="flex flex-wrap gap-4">
          <StepsDetails />
        </div>
      )}
      <Accordion type="single" collapsible className="w-full rounded-md border p-4">
        <AccordionItem value="instructions">
          <AccordionTrigger className="text-left py-0">Instructions</AccordionTrigger>
          <AccordionContent>
            <ScrollArea className="h-[200px] w-full">
              <div className="space-y-4 sm:space-y-6">
                <RichTextDisplay content={assignmentInstructions} className="text-sm" />
                {isMaximizedEditor && !isAdmin && (
                  <div className="flex flex-wrap gap-4">
                    <StepsDetails />
                  </div>
                )}
              </div>
            </ScrollArea>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
