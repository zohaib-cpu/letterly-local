import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class DocumentsDirectModel extends ApiModel<typeof api.getDocumentsDirect> {
  get rawData() {
    return this.resource.data
  }

  get headers() {
    return this.resource.headers
  }
}
