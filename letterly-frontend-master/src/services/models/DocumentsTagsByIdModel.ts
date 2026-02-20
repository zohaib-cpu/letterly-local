import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class DocumentsTagsByIdModel extends ApiModel<typeof api.getDocumentsTagsById> {
  get rawData() {
    return this.resource.data
  }
}
