import { DialogClose, DialogDescription } from 'components/ui/dialog'
import ReadingMaterials from 'components/common/form/dialog-form/partials/reading-materials'
import { Button } from 'components/ui/button'
import { ScrollArea } from 'components/ui/scroll-area'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AssignmentDto } from '@/services/LetterlyApi'
import { AssignmentDetails } from './assignment-details'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'
import { RichTextDisplay } from '@/components/common/rich-text-display/rich-text-display'
import { useEffect, useState } from 'react'
import { useOrganization } from '@/hooks/useOrganization'
import { useParams } from 'next/navigation'
import axios from 'axios'

export default function ViewAssignmentContent() {
  const { dialogData } = useDialogContext<AssignmentDto>()
  const [fullAssignmentData, setFullAssignmentData] = useState<AssignmentDto | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { organization } = useOrganization()
  const params = useParams()

  // Get organization slug from URL params if useOrganization hook doesn't work
  const organizationSlug = organization || (params?.organization as string) || 'test'

  // Fetch full assignment details using direct HTTP request
  useEffect(() => {
    const fetchFullAssignmentData = async () => {
      if (!dialogData?.id || !organizationSlug) {
        setLoading(false)
        setError(`Missing required data: ID=${dialogData?.id}, Org=${organizationSlug}`)
        return
      }

      try {
        setLoading(true)
        setError(null)

        const adminUrl = `/api/${organizationSlug}/assignments/admin/${dialogData.id}`
        const response = await axios.get(adminUrl, {
          headers: {
            'Content-Type': 'application/json'
          }
        })

        setFullAssignmentData(response.data as AssignmentDto)
      } catch (err: any) {
        setError(
          `Failed to load assignment details: ${err?.response?.status || err?.message || 'Unknown error'}`
        )
        // Fallback to the data from the list
        setFullAssignmentData(dialogData)
      } finally {
        setLoading(false)
      }
    }

    fetchFullAssignmentData()
  }, [dialogData?.id, organizationSlug, dialogData])

  // Use full data if available, otherwise fallback to list data
  const assignmentData = fullAssignmentData || dialogData
  const { documents, assignmentDescription, assignmentInstructions, assignmentName } =
    assignmentData || {}

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-8 space-y-2">
        <div className="text-sm text-muted-foreground">Loading assignment details...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center p-8 space-y-4">
        <div className="text-sm text-red-600">{error}</div>
        <div className="text-xs text-gray-500">Using fallback data from list...</div>
      </div>
    )
  }

  return (
    <>
      <AssignmentDetails assignmentData={assignmentData} />
      <DialogDescription className="sr-only">{assignmentName}</DialogDescription>
      <Accordion
        type="multiple"
        defaultValue={['description', 'instructions']}
        className="w-full rounded-md border p-4"
      >
        <AccordionItem value="description">
          <AccordionTrigger className="text-left py-1">Description</AccordionTrigger>
          <AccordionContent>
            {assignmentDescription && (
              <div className="space-y-4">
                <ScrollArea className="h-[200px] w-full rounded-md border p-4">
                  <div className="space-y-4 sm:space-y-6">
                    <RichTextDisplay content={assignmentDescription} className="text-sm" />
                  </div>
                </ScrollArea>
              </div>
            )}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="instructions">
          <AccordionTrigger className="text-left py-1">Instructions</AccordionTrigger>
          <AccordionContent>
            {assignmentInstructions && (
              <div className="space-y-4">
                <ScrollArea className="h-[200px] w-full rounded-md border p-4">
                  <div className="space-y-4 sm:space-y-6">
                    <RichTextDisplay content={assignmentInstructions} className="text-sm" />
                  </div>
                </ScrollArea>
              </div>
            )}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <div className="space-y-6">
        <ReadingMaterials title="Assignment materials:" documents={documents} />
      </div>
      <div className="mt-6 flex justify-end space-x-2">
        <DialogClose asChild>
          <Button type="button" variant="outlined">
            Close
          </Button>
        </DialogClose>
      </div>
    </>
  )
}
