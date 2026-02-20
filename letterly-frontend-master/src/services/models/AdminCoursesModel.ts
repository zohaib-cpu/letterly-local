import { api } from 'services/api'
import { ApiModel } from './ApiModel'
import { CourseDto } from '../LetterlyApi'

export class AdminCoursesModel extends ApiModel<typeof api.getAdminCourses> {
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

  get coursesSelectOptions() {
    if (!this.rawData) return []

    return this.rawData.data.map((item: CourseDto) => ({
      label: item.courseName,
      value: item.id,
      id: item.id
    }))
  }
}
