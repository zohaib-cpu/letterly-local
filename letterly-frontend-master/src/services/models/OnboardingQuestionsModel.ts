import { api } from 'services/api'
import { UserQuestionDto } from '../LetterlyApi'

import { ApiModel } from './ApiModel'

export class OnboardingQuestionsModel extends ApiModel<typeof api.getOnboardingQuestions> {
  get rawData(): UserQuestionDto[] {
    return this.resource.data.data
  }

  get meta() {
    return this.resource.data.meta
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
}
