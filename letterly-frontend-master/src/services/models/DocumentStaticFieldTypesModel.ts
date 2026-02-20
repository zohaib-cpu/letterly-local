import { api } from 'services/api'

import { ApiModel } from './ApiModel'
import { DocumentTagFieldTypeDto } from '../LetterlyApi'

export class DocumentStaticFieldTypesModel extends ApiModel<
  typeof api.getDocumentStaticFieldTypes
> {
  get rawData() {
    return this.resource.data
  }

  get fieldTypesOptions() {
    if (!this.rawData.data) {
      return []
    }

    return this.rawData.data.map((item: DocumentTagFieldTypeDto) => ({
      label: item.fieldType,
      value: item.id,
      id: item.id
    }))
  }
}
