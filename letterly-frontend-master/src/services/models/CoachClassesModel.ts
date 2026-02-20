import { api } from 'services/api'
import { ClassDto, PageMetaDto } from 'services/LetterlyApi'
import { ApiModel } from './ApiModel'

type InsightsFiltersType = Pick<ClassDto, 'className' | 'id'>

export class CoachClassesModel extends ApiModel<typeof api.getCoachClasses> {
  private selectAllOption: InsightsFiltersType = {
    id: 0,
    className: 'Select all'
  }

  get rawData(): ClassDto[] {
    return this.resource.data.data ?? []
  }

  get insightsClassesBannerOptions(): InsightsFiltersType[] {
    return [
      this.selectAllOption,
      ...this.rawData.map((el) => ({
        id: el.id,
        className: el.className
      }))
    ]
  }

  isAllSelected(selectedIds: number[]): boolean {
    return selectedIds.length === this.rawData.length
  }

  toggleAll(currentSelected: number[]): number[] {
    if (this.isAllSelected(currentSelected)) {
      return []
    } else {
      return this.rawData.map((c) => c.id)
    }
  }

  toggleClass(classId: number, currentSelected: number[]): number[] {
    if (currentSelected.includes(classId)) {
      return currentSelected.filter((id) => id !== classId)
    } else {
      return [...currentSelected, classId]
    }
  }

  get meta(): PageMetaDto {
    return this.resource.data.meta
  }

  get isEmpty() {
    return this.rawData.length === 0
  }

  get totalPages() {
    if (this.meta.pageCount === 0) {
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
