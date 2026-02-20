export const FORM_FIELD = {
  TAG_NAME: 'documentTagName',
  VALUE_KEYWORD: 'valueKeywordId',
  FIELD_TYPE: 'fieldTypeId',
  TYPE_SCOPE: 'documentTagTypeScopeId',
  ATTRIBUTE_DATA_TYPE_ID: 'attributeDataTypeId',
  REQUIRED: 'isRequired',
  ARRAY_VALUE: 'arrayValue',
  VALUES: 'values',
  VALUE_LABEL: 'label',
  VALUE_ID: 'id'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.TAG_NAME]: 'Enter tag name',
  [FORM_FIELD.VALUE_KEYWORD]: 'Select keyword type',
  [FORM_FIELD.ATTRIBUTE_DATA_TYPE_ID]: 'Select attribute data type',
  [FORM_FIELD.FIELD_TYPE]: 'Select field type',
  [FORM_FIELD.TYPE_SCOPE]: 'Select type scope',
  [FORM_FIELD.VALUE_LABEL]: 'Enter label'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.TAG_NAME]: 'Tag name',
  [FORM_FIELD.VALUE_KEYWORD]: 'Keyword type',
  [FORM_FIELD.FIELD_TYPE]: 'Field type',
  [FORM_FIELD.TYPE_SCOPE]: 'Type scope',
  [FORM_FIELD.ATTRIBUTE_DATA_TYPE_ID]: 'Attribute data type',
  [FORM_FIELD.REQUIRED]: 'Required',
  [FORM_FIELD.ARRAY_VALUE]: 'Array value',
  [FORM_FIELD.VALUES]: 'Values',
  [FORM_FIELD.VALUE_LABEL]: 'Label'
} as const
