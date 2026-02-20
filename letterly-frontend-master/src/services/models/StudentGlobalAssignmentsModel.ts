import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class StudentGlobalAssignmentsModel extends ApiModel<
  typeof api.getGlobalStudentAssignments
> {
  get rawData() {
    return this.resource.data
  }

  get activeAssignments() {
    // @ts-expect-error Todo: Problem with types
    return this.resource.data.data.filter((el) => el.active)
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
}
