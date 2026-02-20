import { api } from 'services/api'

import { ApiModel } from './ApiModel'
import { DocumentTagTypeScopeDto } from '../LetterlyApi'

export class DocumentStaticTypeScopesModel extends ApiModel<
  typeof api.getDocumentStaticTypeScopes
> {
  get rawData() {
    return this.resource.data
  }

  get typeScopesOptions() {
    if (!this.rawData.data) {
      return []
    }

    return this.rawData.data.map((item: DocumentTagTypeScopeDto) => ({
      label: item.documentTagTypeScope,
      value: item.id,
      id: item.id
    }))
  }
}
