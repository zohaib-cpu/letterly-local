import { Select, Option } from '@/components/common/form/components/form-select'
import { useOrganization } from '@/hooks/useOrganization'
import { useCoachClasses } from '@/services/query/useCoachClasses'
import { useCoachStudents } from '@/services/query/useCoachStudents'
import { BannerInsightsBase } from './banner-insights-base'
import { useInsightsContext } from '../../context/context/insights-context'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { useUrlState } from '@/hooks/useUrlState'
import { URL_PARAMS } from '@/data/url-params'

export const CoachBannerInsights = () => {
  const { organization } = useOrganization()
  const { updateInsightsStudents } = useInsightsContext()

  const {
    data: coachClassesData,
    isPending: isPendingClasses,
    isError: isErrorClasses,
    error: errorClasses
  } = useCoachClasses([organization])

  const {
    data: myStudentsData,
    isPending: isPendingStudents,
    isError: isErrorStudents,
    error: errorStudents
  } = useCoachStudents([organization])

  const [selectedStudentId, setSelectedStudentId] = useUrlState<string>({
    param: URL_PARAMS.STUDENT_ID,
    onChange: (newStudentId) => {
      if (newStudentId && !isNaN(Number(newStudentId))) {
        updateInsightsStudents?.([Number(newStudentId)])
      } else {
        updateInsightsStudents?.([])
      }
    }
  })

  const getCurrentSelectedStudent = () => {
    if (!myStudentsData?.studentsSelectOptions || !selectedStudentId) {
      return undefined
    }

    return myStudentsData.studentsSelectOptions.find(
      (student) => String(student.id) === selectedStudentId
    )
  }

  const handleStudentChange = (student?: Option) => {
    setSelectedStudentId(student ? String(student.id) : null)
  }

  const renderStudentSelect = () => {
    if (isPendingStudents) {
      return <ViewLoadingSelect className="w-[180px] h-10" />
    }

    if (isErrorStudents) {
      return <ViewError error={errorStudents} />
    }

    if (!myStudentsData) {
      return null
    }

    return (
      <Select
        value={getCurrentSelectedStudent()}
        options={myStudentsData.studentsSelectOptions}
        onChange={handleStudentChange}
        placeholder="Select student..."
        searchPlaceholder="Search student..."
        emptyMessage="No students found"
        showClearButton={true}
      />
    )
  }

  return (
    <BannerInsightsBase
      classesData={coachClassesData}
      isPending={isPendingClasses}
      isError={isErrorClasses}
      error={errorClasses}
      additionalControls={renderStudentSelect()}
    />
  )
}
