import { ClassDto, PromoCodeDto } from '../../../../services/LetterlyApi'
import { FORM_FIELD } from './consts'

export interface CoursesModelData {
  id: number
  courseName: string
  order: number
  costUSD: number
  cartCostUSD: number
  promoCode?: PromoCodeDto
  paid: boolean
  selected: boolean
  classSelector: number
  classCourses: {
    selected: boolean
    id: number
    class: ClassDto
  }[]
  subCourses: CoursesModelData[]
}

export interface CourseBuyoutFormData {
  [FORM_FIELD.COURSES]: CoursesModelData[]
  [FORM_FIELD.TOTAL_COST]: number
  [FORM_FIELD.STRIPE_LINK]: string
}
