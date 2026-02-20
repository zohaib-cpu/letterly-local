import { api } from 'services/api'

import { ApiModel } from './ApiModel'
import { LanguageDto } from '../LetterlyApi'

export class SupportedLanguagesModel extends ApiModel<typeof api.getSupportedLanguages> {
  get rawData() {
    return this.resource.data
  }

  get meta() {
    return this.rawData.meta
  }

  get totalPages() {
    if (!this.meta.pageCount) {
      return 1
    }

    return this.meta.pageCount
  }

  get totalRecords() {
    if (!this.meta.itemCount) {
      return 0
    }

    return this.meta.itemCount
  }

  get selectOptions() {
    if (!this.rawData.data) return []

    return this.rawData.data.map((item: LanguageDto) => ({
      label: item.languageName,
      value: item.id,
      id: item.id
    }))
  }
}
