import { api } from 'services/api'

import { ApiModel } from './ApiModel'
import { DocumentTagKeywordTypeDto } from '../LetterlyApi'

export class DocumentStaticKeywordTypesModel extends ApiModel<
  typeof api.getDocumentStaticKeywordTypes
> {
  get rawData() {
    return this.resource.data
  }

  get keywordTypesOptions() {
    if (!this.rawData.data) {
      return []
    }

    return this.rawData.data.map((item: DocumentTagKeywordTypeDto) => ({
      label: item.keywordType,
      value: item.id,
      id: item.id
    }))
  }
}
