import React, { useEffect } from 'react'
import { useFieldArray, useFormContext, useWatch } from 'react-hook-form'
import { SkillsBoxField } from '@/components/common/form/dialog-form/partials/skills-box-field'
import { FORM_FIELD, FORM_FIELD_NAMES } from '../coach-worksheet/consts'

interface Skill {
  [FORM_FIELD_NAMES.RUBRIC_TYPE]: number
  [FORM_FIELD_NAMES.NAME]: string
  [FORM_FIELD_NAMES.TOTAL_GRADE]: boolean
  [FORM_FIELD_NAMES.GRADE]: number
  [FORM_FIELD_NAMES.MAX_GRADE]: number
}

interface FormValues {
  [FORM_FIELD.COACH_SKILLS]: Skill[]
}

interface StepSkillsCoachProps {
  isClosed: boolean
}

interface FieldWithIndex {
  field: Skill
  index: number
}

interface SkillsAccumulator {
  regularFields: FieldWithIndex[]
  totalField?: FieldWithIndex
}

interface WatchedSkillsAccumulator {
  regularGrades: Skill[]
  totalGrade?: { skill: Skill; index: number }
}

export const StepSkillsCoach: React.FC<StepSkillsCoachProps> = ({ isClosed }) => {
  const { control, setValue } = useFormContext<FormValues>()
  const { fields } = useFieldArray({
    control,
    name: FORM_FIELD.COACH_SKILLS
  })

  const watchedSkills = useWatch({
    control,
    name: FORM_FIELD.COACH_SKILLS
  })

  useEffect(() => {
    if (watchedSkills?.length) {
      const { regularGrades, totalGrade } = watchedSkills.reduce<WatchedSkillsAccumulator>(
        (acc, skill, index) => {
          if (skill.totalGrade) {
            acc.totalGrade = { skill, index }
          } else {
            acc.regularGrades.push(skill)
          }
          return acc
        },
        { regularGrades: [], totalGrade: undefined }
      )

      if (totalGrade) {
        const sum = parseFloat(
          regularGrades.reduce((acc, skill) => acc + skill.grade, 0).toFixed(1)
        )

        if (sum !== totalGrade.skill.grade) {
          setValue(`${FORM_FIELD.COACH_SKILLS}.${totalGrade.index}.grade`, sum, {
            shouldValidate: true
          })
        }
      }
    }
  }, [watchedSkills, setValue])

  // set totalGrade: true as the last in the list
  const { regularFields, totalField } = fields.reduce<SkillsAccumulator>(
    (acc, field, index) => {
      if (field[FORM_FIELD_NAMES.TOTAL_GRADE]) {
        acc.totalField = { field, index }
      } else {
        acc.regularFields.push({ field, index })
      }
      return acc
    },
    { regularFields: [], totalField: undefined }
  )

  return (
    <div>
      {regularFields.map(({ field, index }) => (
        <SkillsBoxField
          key={field[FORM_FIELD_NAMES.RUBRIC_TYPE]}
          name={`${FORM_FIELD.COACH_SKILLS}.${index}.grade`}
          maxValue={field[FORM_FIELD_NAMES.MAX_GRADE]}
          control={control}
          readOnly={isClosed}
          classificationName={field[FORM_FIELD_NAMES.NAME]}
          isOverall={false}
        />
      ))}

      {totalField && (
        <SkillsBoxField
          key={totalField.field[FORM_FIELD_NAMES.RUBRIC_TYPE]}
          name={`${FORM_FIELD.COACH_SKILLS}.${totalField.index}.grade`}
          maxValue={totalField.field[FORM_FIELD_NAMES.MAX_GRADE]}
          control={control}
          readOnly={true}
          classificationName={totalField.field[FORM_FIELD_NAMES.NAME]}
          isOverall={true}
        />
      )}
    </div>
  )
}
