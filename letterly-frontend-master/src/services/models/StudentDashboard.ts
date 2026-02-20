import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class StudentDashboardModel extends ApiModel<typeof api.getStudentDashboard> {
  get rawData() {
    return this.resource.data
  }

  get feedbackData() {
    return this.rawData.feedback
  }

  get recentlyCompletedData() {
    return this.rawData.recentlyCompleted
  }
}
