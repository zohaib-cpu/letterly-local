import { FeedbackGradeDto, RubricTypeDto } from '@/services/LetterlyApi'
import { FORM_FIELD_NAMES } from '../coach-essay/consts'

const mapFeedbackGrades = (feedbackGrades: FeedbackGradeDto[]) => {
  return feedbackGrades.map((grade) => ({
    [FORM_FIELD_NAMES.RUBRIC_TYPE]: grade.rubricType.id,
    [FORM_FIELD_NAMES.NAME]: grade.rubricType.rubricType,
    [FORM_FIELD_NAMES.TOTAL_GRADE]: grade.rubricType.totalGrade,
    [FORM_FIELD_NAMES.GRADE]: grade.grade,
    [FORM_FIELD_NAMES.MAX_GRADE]: grade.rubricType.maxGrade
  }))
}

const mapRubricTypes = (rubricTypes: RubricTypeDto[]) => {
  return rubricTypes.map((rubric) => ({
    [FORM_FIELD_NAMES.RUBRIC_TYPE]: rubric.id,
    [FORM_FIELD_NAMES.NAME]: rubric.rubricType,
    [FORM_FIELD_NAMES.TOTAL_GRADE]: rubric.totalGrade,
    // TODO: pytanie czy mozna połówki? - wtedy tez trzeba zmienic w skillsBoxach step a tu nie dawac math.round
    [FORM_FIELD_NAMES.GRADE]: Math.round(rubric.maxGrade / 2),
    [FORM_FIELD_NAMES.MAX_GRADE]: rubric.maxGrade
  }))
}

const getSkillsDefaultValues = (
  feedbackGrades: FeedbackGradeDto[] | undefined,
  rubricTypes: RubricTypeDto[]
) => {
  if (feedbackGrades && feedbackGrades.length > 0) {
    return mapFeedbackGrades(feedbackGrades)
  }
  return mapRubricTypes(rubricTypes)
}

export { getSkillsDefaultValues }
