import { FormImageUpload } from '@/components/common/form/components/file-upload-field'
// import { FormNumber } from '@/components/common/form/components/form-number'
import { FormSelect } from '@/components/common/form/components/form-select'
import { FormSwitch } from '@/components/common/form/components/form-switch'
import { FormText } from '@/components/common/form/components/form-text'
import { DocumentTagTypeDto } from '@/services/LetterlyApi'
import { processFiles } from '@/utils/processFiles'
import { UseControllerProps } from 'react-hook-form'

export interface DynamicFieldProps {
  fieldConfig: DocumentTagTypeDto
  name: string
  rules?: Omit<UseControllerProps['rules'], 'setValueAs'>
  disabled?: boolean
  className?: string
  wrapperClass?: string
  additionalData?: any
}

export const DynamicField: React.FC<DynamicFieldProps> = ({
  fieldConfig,
  rules,
  disabled,
  className,
  wrapperClass,
  name,
  additionalData
}) => {
  const { documentTagName, attributeDataType, arrayValue, arrayValues, fieldType, isRequired } =
    fieldConfig

  const baseProps = {
    name,
    rules: {
      ...rules,
      required: isRequired
    },
    label: documentTagName,
    disabled,
    placeholder: 'Please type here',
    className: className || 'min-w-[210px]',
    wrapperClass: wrapperClass || 'flex justify-between gap-2 items-center flex-wrap'
  }

  // If disabled, always render FormText (to display keywordValue!)
  if (disabled) {
    return <FormText {...baseProps} placeholder="-" />

    // switch (fieldType?.fieldType) {
    //   case 'Image Upload':
    //     return <FormImageUpload accept={{ 'image/*': ['.png', '.jpg', '.jpeg'] }} {...baseProps} />

    //   default:
    // }
  }

  // For enabled fields, use original logic
  if (fieldType?.fieldType === 'Select' || (arrayValue && arrayValues && arrayValues.length > 0)) {
    return (
      <FormSelect
        {...baseProps}
        options={
          arrayValues?.map((option) => ({
            // @ts-expect-error - type
            value: option.id,
            // @ts-expect-error - type
            label: option.documentTagValue,
            // @ts-expect-error - type
            id: option.id
          })) || []
        }
        placeholder="Please Select"
      />
    )
  }

  switch (fieldType?.fieldType) {
    case 'Switch':
      return (
        <FormSwitch
          {...baseProps}
          className="flex-row-reverse justify-between gap-2 w-full space-x-0"
        />
      )

    case 'Image Upload':
      return (
        <FormImageUpload
          accept={{ 'image/*': ['.png', '.jpg', '.jpeg'] }}
          {...baseProps}
          className="flex justify-between gap-2 items-center"
          // @ts-expect-error --  types?
          initialFiles={processFiles(additionalData?.metaDataFile, true)}
        />
      )

    case 'Input Text':
      switch (attributeDataType.code) {
        // case 'INTEGER':
        //   return <FormNumber {...baseProps} step={1} />

        // case 'FLOAT':
        //   return <FormNumber {...baseProps} step={0.01} />

        // case 'VARCHAR':
        default:
          return <FormText {...baseProps} />
      }

    default:
      return <FormText {...baseProps} />
  }
}
