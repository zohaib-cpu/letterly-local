import { FormFileUpload } from '@/components/common/form/components/file-upload-field'
import { FORM_FIELD, FORM_PLACEHOLDER } from '../consts'
import { DocumentDto } from '@/services/LetterlyApi'
import { DOCUMENT_ACCESS_PERMISSION } from '@/data/document-permission-type'

interface AssignmentFilesTabProps {
  studentDocuments: DocumentDto[]
  coachDocuments: DocumentDto[]
}

export const AssignmentFilesTab = ({
  studentDocuments,
  coachDocuments
}: AssignmentFilesTabProps) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <FormFileUpload
        accept={{
          'application/msword': ['.doc'],
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
          'application/pdf': ['.pdf'],
          'video/mp4': ['.mp4']
        }}
        name={FORM_FIELD.STUDENT_FILES}
        initialFiles={studentDocuments || []}
        multiple
        label={FORM_PLACEHOLDER[FORM_FIELD.STUDENT_FILES]}
        permissionType={DOCUMENT_ACCESS_PERMISSION.STUDENT}
      />
      <FormFileUpload
        accept={{
          'application/msword': ['.doc'],
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
          'application/pdf': ['.pdf'],
          'video/mp4': ['.mp4']
        }}
        name={FORM_FIELD.COACH_FILES}
        initialFiles={coachDocuments || []}
        multiple
        label={FORM_PLACEHOLDER[FORM_FIELD.COACH_FILES]}
        permissionType={DOCUMENT_ACCESS_PERMISSION.COACH}
      />
    </div>
  )
}
