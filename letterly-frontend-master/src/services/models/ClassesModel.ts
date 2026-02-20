import { api } from 'services/api'

import { ApiModel } from './ApiModel'
import { ClassDto } from '../LetterlyApi'

export class ClassesModel extends ApiModel<typeof api.getClasses> {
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

  get classesSelectOptions() {
    if (!this.rawData.data) return []

    return this.rawData.data.map((item: ClassDto) => ({
      label: item.className,
      description: item.description,
      value: item.id,
      id: item.id
    }))
  }

  getCurrentSelectedClass(selectedClassId: number | undefined) {
    return this.classesSelectOptions.find((student) => student.id == Number(selectedClassId))
  }
}
