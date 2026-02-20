import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FormProvider, useFieldArray } from 'react-hook-form'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from './consts'
import { FormText } from '@/components/common/form/components/form-text'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { DialogClose } from '@/components/ui/dialog'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { useSubmitUpdateTag } from './hooks/useSubmitUpdateTag'
import { DeleteTagDialog } from './delete-document-tag-dialog'
import { DocumentTagDialogProps } from './types'
import { AttributeDataTypeSelect } from './partials/attribute-data-type-select'
import { FieldTypeSelect } from './partials/field-type-select'
import { KeywordTypesSelect } from './partials/keyword-types-select'
import { TypeScopesSelect } from './partials/type-scopes-select'
import { FormSwitch } from '@/components/common/form/components/form-switch'
import { Plus, Trash } from 'lucide-react'
import { useEffect } from 'react'
import { useSubmitCreateNewTag } from './hooks/useSubmitCreateNewTag'
import { ArrayValueDto, DocumentTagTypeDto } from '@/services/LetterlyApi'
import { createSelectOptionSafe } from '@/utils/create-select-option-safe'
import { DOCUMENT_TAG_DIALOG_SCHEMA } from './schemas'

export interface NewDocumentTagTypeDto extends Omit<DocumentTagTypeDto, 'arrayValues'> {
  arrayValues: ArrayValueDto[]
}

export const DocumentTagDialog = ({ isEdit }: DocumentTagDialogProps) => {
  const { dialogData, handleClose } = useDialogContext<NewDocumentTagTypeDto>()
  const submitUpdate = useSubmitUpdateTag()
  const submitCreate = useSubmitCreateNewTag()

  const {
    id,
    documentTagName,
    arrayValue,
    attributeDataType,
    documentTagTypeScope,
    fieldType,
    isRequired,
    keywordValue,
    arrayValues
  } = dialogData

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        [FORM_FIELD.ATTRIBUTE_DATA_TYPE_ID]: createSelectOptionSafe(
          attributeDataType,
          'dataTypeName'
        ),
        [FORM_FIELD.FIELD_TYPE]: createSelectOptionSafe(fieldType, 'fieldType'),
        [FORM_FIELD.TAG_NAME]: documentTagName ?? '',
        [FORM_FIELD.TYPE_SCOPE]: createSelectOptionSafe(
          documentTagTypeScope,
          'documentTagTypeScope'
        ),
        [FORM_FIELD.VALUE_KEYWORD]: createSelectOptionSafe(keywordValue, 'keywordType'),
        [FORM_FIELD.REQUIRED]: isRequired ?? false,
        [FORM_FIELD.VALUES]:
          arrayValues?.map((value: ArrayValueDto) => ({
            [FORM_FIELD.VALUE_ID]: value.id,
            // @ts-expect-error - types?
            [FORM_FIELD.VALUE_LABEL]: value.documentTagValue
          })) ?? [],
        [FORM_FIELD.ARRAY_VALUE]: arrayValue ?? false
      }
    },
    DOCUMENT_TAG_DIALOG_SCHEMA
  )

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: FORM_FIELD.VALUES
  })

  const arrayValueField = form.watch(FORM_FIELD.ARRAY_VALUE)

  useEffect(() => {
    if (!arrayValueField) {
      fields.forEach((_, index) => remove(index))
    }
  }, [arrayValueField, remove, fields])

  const onSubmit = form.handleSubmit(isEdit ? submitUpdate : submitCreate)

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex gap-4 flex-col">
        <div className="grid grid-cols-2 gap-4">
          <FormText
            label={FORM_LABEL[FORM_FIELD.TAG_NAME]}
            name={FORM_FIELD.TAG_NAME}
            placeholder={FORM_PLACEHOLDER[FORM_FIELD.TAG_NAME]}
            required
            wrapperClass="space-y-2"
            className="w-full"
          />
          <KeywordTypesSelect />
          <AttributeDataTypeSelect />
          <FieldTypeSelect />
          <TypeScopesSelect />
        </div>
        <FormSwitch label={FORM_LABEL[FORM_FIELD.REQUIRED]} name={FORM_FIELD.REQUIRED} />
        <FormSwitch label={FORM_LABEL[FORM_FIELD.ARRAY_VALUE]} name={FORM_FIELD.ARRAY_VALUE} />

        {arrayValueField && (
          <div className="space-y-4 border p-2 rounded-lg">
            {fields.map((field, index) => (
              <div key={field.id} className="flex gap-4 items-end">
                <FormText
                  label={FORM_LABEL[FORM_FIELD.VALUE_LABEL]}
                  placeholder={FORM_PLACEHOLDER[FORM_FIELD.VALUE_LABEL]}
                  required
                  name={`${FORM_FIELD.VALUES}.${index}.label`}
                  wrapperClass="space-y-2 flex-1"
                  className="w-full"
                />
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => remove(index)}
                  className="self-center hover:text-primary"
                >
                  <Trash className="h-4 w-4 hover:text-current" />
                </Button>
              </div>
            ))}
            <Button
              type="button"
              variant="outlined"
              onClick={() => append({ [FORM_FIELD.VALUE_ID]: null, [FORM_FIELD.VALUE_LABEL]: '' })}
              className="w-full"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Value
            </Button>
          </div>
        )}

        <div className="flex justify-end gap-4">
          {isEdit && (
            <DeleteTagDialog
              id={Number(id)}
              title={documentTagName}
              variant="button"
              onClose={handleClose}
            />
          )}
          <DialogClose asChild>
            <Button variant="outlined" type="button">
              Cancel
            </Button>
          </DialogClose>
          <SubmitButton>{isEdit ? 'Update Tag' : 'Add Tag'}</SubmitButton>
        </div>
      </form>
    </FormProvider>
  )
}
