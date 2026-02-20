import React from 'react'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { UserQuestionDto } from '../../../../../services/LetterlyApi'
import { useOnboardingQuestions } from '../../../../../services/query/useOnboardingQuestions'
import { catchAxiosError } from '../../../../../utils/catch-axios-error'
import { ViewLoadingSelect } from '../../../../common/view-loading/view-loading-select'
import { getUserTypeValue } from '@/utils/get-user-type-value'
import { FormText } from '@/components/common/form/components/form-text'
import { FORM_FIELD, FORM_PLACEHOLDER } from '@/components/pages/root/root-signup/consts'
import { FormMultiSelect } from '@/components/common/form/components/form-multi-select'

export const FieldUserQuestions: React.FC<{ userType: string }> = (props) => {
  const { userType } = props
  const { organization } = useOrganization()

  const { data, isPending, isError, error } = useOnboardingQuestions([
    organization,
    {
      userType: getUserTypeValue(userType) as unknown as number
    }
  ])

  if (isPending) {
    return <ViewLoadingSelect />
  }

  if (isError) {
    return catchAxiosError(error)
  }

  return (
    <>
      {data.rawData.map((el) => (
        <Question
          key={el.id}
          id={el.id}
          question={el.question}
          possibleAnswers={el.possibleAnswers}
          fieldType={el.fieldType}
        />
      ))}
    </>
  )
}

const Question: React.FC<UserQuestionDto> = (props) => {
  const { question, id, possibleAnswers, fieldType } = props

  if (fieldType === 'text') {
    return (
      <FormText
        name={`${FORM_FIELD.QUESTION}.${id}.answer`}
        label={question}
        additionalLabel={
          possibleAnswers && (
            <span className="text-xs">
              Possible answers:{' '}
              {possibleAnswers.map((answer, idx) => (
                <li key={idx}>{answer.display}</li>
              ))}
            </span>
          )
        }
        placeholder={FORM_PLACEHOLDER[FORM_FIELD.QUESTION]}
        type="text"
        variant="form"
        className="w-full"
        wrapperClass="space-y-2"
      />
    )
  }

  if (fieldType === 'multiselect') {
    return (
      <FormMultiSelect
        label={question}
        name={`${FORM_FIELD.QUESTION}.${id}.answer`}
        placeholder="Select your answer"
        options={
          possibleAnswers
            ? possibleAnswers?.map((el) => {
                return {
                  id: el.id,
                  value: el.id,
                  label: el.display
                }
              })
            : []
        }
      />
    )
  }

  return <div>Test</div>
}
