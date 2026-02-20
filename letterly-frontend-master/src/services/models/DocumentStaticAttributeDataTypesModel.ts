import { api } from 'services/api'

import { ApiModel } from './ApiModel'
import { DocumentTagAttributeDataTypeDto } from '../LetterlyApi'

export class DocumentStaticAttributeDataTypesModel extends ApiModel<
  typeof api.getDocumentStaticAttributeDataTypes
> {
  get rawData() {
    return this.resource.data
  }

  get attributeDataTypesOptions() {
    if (!this.rawData.data) {
      return []
    }
    return this.rawData.data.map((item: DocumentTagAttributeDataTypeDto) => ({
      label: item.dataTypeName,
      value: item.id,
      id: item.id
    }))
  }
}
