import { api } from 'services/api'
import { MyStudentsDto } from 'services/LetterlyApi'
import { ApiModel } from './ApiModel'

export class CoachStudentsModel extends ApiModel<typeof api.getCoachStudents> {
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

  get studentsSelectOptions() {
    if (!this.rawData?.data) return []

    return this.rawData.data.map((student: MyStudentsDto) => ({
      id: student.studentId,
      value: student.studentId,
      label: `${student.firstName} ${student.lastName}`
    }))
  }
}
