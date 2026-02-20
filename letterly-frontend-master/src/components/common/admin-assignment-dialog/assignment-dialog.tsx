import { useFormWithSchema } from '../form/hooks/useFormWithSchema'
import { FormProvider } from 'react-hook-form'
import { Button } from '../../ui/button'
import { SubmitButton } from '../form/components/form-btn-submit'
import { ASSIGNMENT_DIALOG_SCHEMA } from './schemas'
import Tabs, { TabProps } from '@/components/common/tabs/tabs'
import { Separator } from '@/components/ui/separator'
import { useEffect, useState, useRef } from 'react'
import { FORM_FIELD } from './consts'
import { AssignmentDetailsTab } from './partials/assignment-details-tab'
import { AssignmentFilesTab } from './partials/assignment-files-tab'
import { AssignmentContentTab } from './partials/assignment-content-tab'
import { useSubmitCreateAssignment } from './hooks/useSubmitCreateAssignment'
import { AssignmentDialogProps } from './types'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AssignmentDto, DocumentTagTypeDto } from '@/services/LetterlyApi'
import { splitDateTime } from '@/utils/combine-date-time'
import { filterDocuments } from '../../../utils/filterDocuments'
import { useSubmitUpdateAssignment } from './hooks/useSubmitUpdateAssignment'
import { DeleteAssignmentDialog } from './delete-assignment-dialog'
import { AssignmentTagsTab } from './partials/assignment-tags-tab'
import { useDocumentTagsTypes } from '@/services/query/useDocumentTagsTypes'
import { useOrganization } from '@/hooks/useOrganization'
import { useGetDocumentsTagsById } from '@/services/query/useGetDocumentsTagsById'
import { mapTagValueByFieldType } from './utils'
import { stringToRichText } from './utils/rich-text-converter'

export const AssignmentDialog = ({ isEdit }: AssignmentDialogProps) => {
  const resetRef = useRef(false)
  const { dialogData, handleClose } = useDialogContext<AssignmentDto>()
  const { organization } = useOrganization()
  const createAssignment = useSubmitCreateAssignment()
  const updateAssignment = useSubmitUpdateAssignment()

  const {
    assignmentName,
    assignmentType,
    assignmentClassification,
    readingDifficultyLevel,
    rubricName,
    dueDate,
    turnAroundTime,
    publishingAllowed,
    assignmentDescription,
    assignmentInstructions,
    maxRounds,
    order,
    documents,
    id,
    classTopic,
    active,
    essayWordLimitMin,
    essayWordLimitMax,
    isFree
  } = dialogData

  const { data: dataById } = useGetDocumentsTagsById(
    [
      String(id),
      organization,
      {
        // TODO: ENUMS?
        documentLinkIdTypeId: '3'
      }
    ],
    {
      refetchOnMount: true,
      enabled: !!id
    }
  )

  const { data } = useDocumentTagsTypes([
    organization,
    {
      take: 50
    }
  ])

  const { coachDocuments, studentDocuments } = filterDocuments(documents)
  const [selectedClass, setSelectedClass] = useState<number | undefined>(
    classTopic?.class.id || undefined
  )

  const assignmentTags = data?.rawData?.data
    ?.filter((item: DocumentTagTypeDto) => item.documentTagTypeScope?.code === 'ASSIGNMENT_TIME')
    .map((tag: DocumentTagTypeDto) => {
      let metaDataValue: any = null

      // IMPORTANT: Check field type FIRST to ensure correct type
      if (tag.keywordValue !== null) {
        metaDataValue = tag.keywordValue.keywordType
      } else if (tag.fieldType?.fieldType === 'Select') {
        // Select fields need an Option object or null, NEVER empty string
        metaDataValue = null
      } else if (tag.fieldType?.fieldType === 'Switch') {
        metaDataValue = false
      } else if (tag.fieldType?.fieldType === 'Input Text') {
        metaDataValue = ''
      }
      // For other field types (Image Upload, etc.), default to null

      return {
        documentTagTypeId: tag.id,
        metaDataValue,
        disabled: tag.keywordValue !== null
      }
    })
    // Sanitize: Ensure Select fields never have empty strings
    ?.map((tag: any) => {
      const tagConfig = data?.rawData?.data?.find(
        (t: DocumentTagTypeDto) => Number(t.id) === Number(tag.documentTagTypeId)
      )
      if (tagConfig?.fieldType?.fieldType === 'Select' && tag.metaDataValue === '') {
        return { ...tag, metaDataValue: null }
      }
      return tag
    })

  const form = useFormWithSchema(
    {
      mode: 'all',
      context: {
        documentTags: data?.rawData.data || []
      },
      defaultValues: {
        [FORM_FIELD.TITLE]: assignmentName || '',
        [FORM_FIELD.CLASS]: classTopic?.class
          ? {
              id: classTopic?.class.id,
              label: classTopic?.class.className,
              value: classTopic?.class.id
            }
          : undefined,
        [FORM_FIELD.CLASS_TOPIC]: classTopic
          ? { id: classTopic.id, label: classTopic.title, value: classTopic.id }
          : undefined,
        [FORM_FIELD.ASSIGNMENT_TYPE]: assignmentType
          ? {
              id: Number(assignmentType.id),
              label: assignmentType.assignmentType,
              value: Number(assignmentType.id)
            }
          : undefined,
        [FORM_FIELD.ASSIGNMENT_CLASSIFICATION]: assignmentClassification
          ? {
              label: assignmentClassification.assignmentType,
              value: assignmentClassification.id,
              id: assignmentClassification.id
            }
          : undefined,
        [FORM_FIELD.DIFFICULTY_LEVEL]: readingDifficultyLevel
          ? {
              label: readingDifficultyLevel.description,
              value: readingDifficultyLevel.id,
              id: readingDifficultyLevel.id
            }
          : undefined,
        [FORM_FIELD.RUBRIC]: rubricName
          ? {
              id: rubricName.id,
              label: rubricName.rubricName,
              value: rubricName.id
            }
          : undefined,
        [FORM_FIELD.DUE_DATE]: dueDate ? splitDateTime(dueDate).date : undefined,
        [FORM_FIELD.DUE_DATE_TIME]: dueDate ? splitDateTime(dueDate).time : undefined,
        [FORM_FIELD.TURN_AROUND_TIME]:
          turnAroundTime ??
          (assignmentType?.assignmentType?.toLowerCase().includes('lesson') ? 1 : undefined),
        [FORM_FIELD.ESSAY_WORD_LIMIT_MIN]:
          essayWordLimitMin === undefined
            ? assignmentType?.id === 4 || assignmentType?.value === 4
              ? 5
              : 100 // 5 seconds for recording, 100 words for essay
            : essayWordLimitMin,
        [FORM_FIELD.ESSAY_WORD_LIMIT_MAX]:
          essayWordLimitMax === undefined
            ? assignmentType?.id === 4 || assignmentType?.value === 4
              ? 600
              : 2000 // 600 seconds (10 min) for recording, 2000 words for essay
            : essayWordLimitMax,
        [FORM_FIELD.TOTAL_ROUNDS]: maxRounds
          ? {
              id: maxRounds,
              value: maxRounds,
              label: String(maxRounds)
            }
          : assignmentType?.assignmentType?.toLowerCase().includes('lesson')
            ? {
                id: 'round-1',
                value: '1',
                label: '1'
              }
            : undefined,
        [FORM_FIELD.ORDER]: order ?? undefined,
        [FORM_FIELD.PUBLISHING_ALLOWED]: publishingAllowed ?? false,
        [FORM_FIELD.DESCRIPTION]: stringToRichText(assignmentDescription),
        [FORM_FIELD.INSTRUCTIONS]: stringToRichText(assignmentInstructions),
        [FORM_FIELD.STUDENT_FILES]: {
          filesToUpload: [],
          filesToRemove: [],
          initialFiles: studentDocuments.map((document) => document.id)
        },
        [FORM_FIELD.COACH_FILES]: {
          filesToUpload: [],
          filesToRemove: [],
          initialFiles: coachDocuments.map((document) => document.id)
        },
        [FORM_FIELD.DOCUMENT_TAGS]: assignmentTags || [],
        [FORM_FIELD.ASSIGNMENT_ACTIVE]: active,
        [FORM_FIELD.IS_FREE]: isFree ?? false
      }
    },
    ASSIGNMENT_DIALOG_SCHEMA
  )

  useEffect(() => {
    const initializeForm = async () => {
      const hasData = data?.rawData?.data
      if (!hasData || resetRef.current) return

      const assignmentTags = data.rawData.data
        .filter((item: DocumentTagTypeDto) => item.documentTagTypeScope?.code === 'ASSIGNMENT_TIME')
        .map((tag: DocumentTagTypeDto) => {
          // @ts-expect-error - types
          const existingData = dataById?.rawData.find(
            // @ts-expect-error - types
            (item) => Number(item?.documentTagType?.id) === Number(tag.id)
          )

          const mappedValue = existingData
            ? mapTagValueByFieldType(tag, existingData.metaDataValue)
            : (tag.keywordValue?.keywordType ?? undefined)

          // Set appropriate default based on field type
          // IMPORTANT: Check field type FIRST to ensure correct type for Select fields
          let defaultValue: any = null
          if (tag.fieldType?.fieldType === 'Select') {
            // Select fields need an Option object or null, never empty string
            // Only use mappedValue if it's an object (Option type)
            defaultValue = mappedValue && typeof mappedValue === 'object' ? mappedValue : null
          } else if (tag.fieldType?.fieldType === 'Switch') {
            defaultValue = mappedValue !== undefined && mappedValue !== null ? mappedValue : false
          } else if (tag.fieldType?.fieldType === 'Input Text') {
            defaultValue = mappedValue !== undefined && mappedValue !== null ? mappedValue : ''
          } else if (mappedValue !== undefined && mappedValue !== null) {
            // For other field types, use mappedValue if available
            defaultValue = mappedValue
          }

          return {
            documentTagTypeId: tag.id,
            metaDataValue: defaultValue
          }
        })

      // Ensure Select fields don't have empty strings - transform them to null
      const sanitizedTags = assignmentTags.map((tag: any) => {
        // Find the corresponding tag config to check field type
        const tagConfig = data.rawData.data.find(
          (t: DocumentTagTypeDto) => Number(t.id) === Number(tag.documentTagTypeId)
        )

        // If it's a Select field and metaDataValue is an empty string, set to null
        if (tagConfig?.fieldType?.fieldType === 'Select' && tag.metaDataValue === '') {
          return {
            ...tag,
            metaDataValue: null
          }
        }
        return tag
      })

      form.reset({
        ...form.getValues(),
        [FORM_FIELD.DOCUMENT_TAGS]: sanitizedTags || []
      })

      resetRef.current = true
    }

    initializeForm()
  }, [data, dataById, form])

  // Watch documentTags and sanitize Select fields to prevent empty strings
  const documentTags = form.watch(FORM_FIELD.DOCUMENT_TAGS)
  useEffect(() => {
    if (!documentTags || !data?.rawData?.data) return

    let needsUpdate = false
    const sanitizedTags = documentTags.map((tag: any, index: number) => {
      // Find the corresponding tag config to check field type
      const tagConfig = data.rawData.data.find(
        (t: DocumentTagTypeDto) => Number(t.id) === Number(tag.documentTagTypeId)
      )

      // If it's a Select field and metaDataValue is an empty string, set to null
      if (tagConfig?.fieldType?.fieldType === 'Select' && tag.metaDataValue === '') {
        needsUpdate = true
        return {
          ...tag,
          metaDataValue: null
        }
      }
      return tag
    })

    // Only update if we found empty strings to fix
    if (needsUpdate) {
      form.setValue(FORM_FIELD.DOCUMENT_TAGS, sanitizedTags, { shouldValidate: false })
    }
  }, [documentTags, data, form])

  const tabsData: TabProps[] = [
    {
      id: 'assignment-details',
      label: 'Details',
      content: (
        <AssignmentDetailsTab selectedClass={selectedClass} setSelectedClass={setSelectedClass} />
      )
    },
    {
      id: 'assignment-content',
      label: 'Content',
      content: <AssignmentContentTab />
    },
    {
      id: 'assignment-files',
      label: 'Files',
      content: (
        <AssignmentFilesTab studentDocuments={studentDocuments} coachDocuments={coachDocuments} />
      )
    },
    {
      id: 'assignment-tags',
      label: 'Tags',
      content: <AssignmentTagsTab />
    }
  ]

  const onSubmit = form.handleSubmit(isEdit ? updateAssignment : createAssignment)

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex gap-4 flex-col">
        <Tabs tabs={tabsData} variant="arrows" />
        <Separator />
        <div className="flex justify-between gap-4">
          <Button variant="outlined" type="button" onClick={() => handleClose()}>
            Cancel
          </Button>
          <div className="flex gap-4">
            {isEdit && (
              <DeleteAssignmentDialog
                id={Number(id)}
                classId={classTopic.class.id}
                classTopicId={classTopic.id}
                name={assignmentName}
                variant="button"
                onClose={handleClose}
              />
            )}
            <SubmitButton>{isEdit ? 'Update assignment' : 'Create assignment'}</SubmitButton>
          </div>
        </div>
      </form>
    </FormProvider>
  )
}
