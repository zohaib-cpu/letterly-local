import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class StudentAssignmentsMenuModel extends ApiModel<typeof api.getStudentAssignmentsMenu> {
  get rawData() {
    return this.resource.data
  }

  get assignmentActive() {
    // @ts-expect-error Todo: Problem with types
    return this.resource.data.filter((el) => el.active)
  }
}
