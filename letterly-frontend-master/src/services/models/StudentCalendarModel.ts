import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class StudentCalendarModel extends ApiModel<typeof api.getStudentCalendar> {
  get rawData() {
    return this.resource.data
  }
}
