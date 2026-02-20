import { filterDocuments } from '../../../../../../../utils/filterDocuments'
import ReadingMaterials from '../../../../../../common/form/dialog-form/partials/reading-materials'
import { useFormWithSchema } from '../../../../../../common/form/hooks/useFormWithSchema'
import { FormProvider } from 'react-hook-form'
import { UPDATE_ASSIGNMENT_FORM_SCHEMA } from '../schemas'
import { FORM_FIELD } from '../consts'
import { Button } from '../../../../../../ui/button'
import { SubmitButton } from '../../../../../../common/form/components/form-btn-submit'
import { DialogClose } from '../../../../../../ui/dialog'
import { FormFileUpload } from '@/components/common/form/components/file-upload-field'
import { useDialogContext } from '../../../../../../common/form/dialog-form/dialog-provider'
import { AssignmentDto } from '../../../../../../../services/LetterlyApi'
import { ScrollArea } from '../../../../../../ui/scroll-area'
import DetailsRow from '../../../../../../common/form/dialog-form/partials/details-row'
import { useUpdateAssignment } from '../hooks/use-update-assignment'
import { RichTextDisplay } from '@/components/common/rich-text-display/rich-text-display'

// TODO: initialFiles tymczasowo zakomentowane, jako nie wiemy czy Coach bedzie mógł usuwać pliki - jeśli będzie mógł musimy zmienić to i zamiast ReadingMaterials przekazywać initialFiles do formularza. (oraz zaktualizować hook aby przekazywac pliki do wyślania)
export const StepUpdateAssignment = () => {
  const { dialogData } = useDialogContext<AssignmentDto>()
  const {
    documents,
    assignmentInstructions,
    createdAt,
    updatedAt,
    maxRounds,
    id,
    class: classData,
    classTopic
  } = dialogData

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        [FORM_FIELD.ASSIGNMENT_DOCUMENTS]: {
          filesToUpload: [],
          initialFiles: [],
          // initialFiles: documents.map((file) => file.id),
          filesToRemove: []
        }
      }
    },
    UPDATE_ASSIGNMENT_FORM_SCHEMA
  )

  const onSubmit = useUpdateAssignment(form, id, classData.id!, classTopic.id)
  const { studentDocuments, coachDocuments } = filterDocuments(documents)

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-4 flex-col">
        <div className="flex flex-wrap gap-4">
          {maxRounds && <DetailsRow label="Maximum rounds" value={String(maxRounds)} />}
          {createdAt && <DetailsRow label="Creation date" value={createdAt} type="date" />}
          {updatedAt && <DetailsRow label="Last update date" value={updatedAt} type="date" />}
        </div>
        {assignmentInstructions && (
          <div className="space-y-4">
            <ScrollArea className="h-[200px] w-full rounded-md border p-4">
              <div className="space-y-4 sm:space-y-6">
                <RichTextDisplay content={assignmentInstructions} className="text-sm" />
              </div>
            </ScrollArea>
          </div>
        )}
        <FormFileUpload
          name={FORM_FIELD.ASSIGNMENT_DOCUMENTS}
          accept={{
            'application/msword': ['.doc'],
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
            'application/pdf': ['.pdf'],
            'video/mp4': ['.mp4']
          }}
          multiple
          isDownloadableSwitch={false}
        />
        <ReadingMaterials documents={studentDocuments} title="Student materials" />
        <ReadingMaterials documents={coachDocuments} title="Coach materials" />
        <div className="flex justify-end gap-4">
          <DialogClose asChild>
            <Button variant="outlined" type="button">
              Cancel
            </Button>
          </DialogClose>
          <SubmitButton>Done</SubmitButton>
        </div>
      </form>
    </FormProvider>
  )
}
