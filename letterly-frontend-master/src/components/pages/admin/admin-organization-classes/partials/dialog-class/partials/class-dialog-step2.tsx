import { useFormContext, useWatch } from 'react-hook-form'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { FormDatePicker } from '@/components/common/form/components/form-date-picker'
import { FormTimePicker } from '@/components/common/form/components/form-time-picker'
import { FormTextArea } from '@/components/common/form/components/form-textarea'
import { FormSwitch } from '@/components/common/form/components/form-switch'
import { FormSelect } from '@/components/common/form/components/form-select'
import { useClassTypeDetection } from '../hooks/useClassTypeDetection'
import { Badge } from '@/components/ui/badge'
import { SelectorCoach } from './selector-coach'
import { useInfiniteAdminCourses } from '@/services/infiniteQuery/useInfiniteAdminCourses'
import { useOrganization } from '@/hooks/useOrganization'
import { useMemo } from 'react'
import { Option } from '@/components/common/form/components/form-select'
import { createSelectOptionSafe } from '@/utils/create-select-option-safe'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { ClassDto } from '@/services/LetterlyApi'

/**
 * Step 2: Type-Specific Configuration
 * Shows different fields based on whether class is subscription or bootcamp
 */
export const ClassDialogStep2 = () => {
  const { dialogData } = useDialogContext<ClassDto>()
  const { organization } = useOrganization()
  const form = useFormContext()
  const { isSubscriptionClass, isBootcampClass } = useClassTypeDetection()

  // Watch toggles for conditional rendering
  const showUpgradeToBootcamp = useWatch({
    control: form.control,
    name: FORM_FIELD.SHOW_UPGRADE_TO_BOOTCAMP
  }) as boolean | undefined

  const showInstructorOnByline = useWatch({
    control: form.control,
    name: FORM_FIELD.SHOW_INSTRUCTOR_ON_BYLINE
  }) as boolean | undefined

  const showTextOnByline = useWatch({
    control: form.control,
    name: 'showTextOnByline'
  }) as boolean | undefined

  // Fetch all courses to filter bootcamp courses for upgrade dropdown
  const { data: coursesData } = useInfiniteAdminCourses([
    organization,
    {
      take: 100
    },
    {}
  ])

  // Filter to only bootcamp courses (where program.subscription === false)
  const bootcampCourses = useMemo(() => {
    if (!coursesData?.pages) return []
    const allCourses: any[] = []
    for (const page of coursesData.pages) {
      const courses = page.rawData?.data || []
      allCourses.push(...courses)
    }
    return allCourses
      .filter((course) => course.program?.subscription === false)
      .map((course) =>
        createSelectOptionSafe(
          {
            id: course.id,
            courseName: course.courseName || ''
          },
          'courseName'
        )
      )
  }, [coursesData])

  // Get related bootcamp course for edit mode
  const relatedBootcampCourse = dialogData?.relatedBootcampCourse
  const relatedBootcampCourseOption = relatedBootcampCourse
    ? createSelectOptionSafe(
        {
          id: relatedBootcampCourse.id,
          courseName: relatedBootcampCourse.courseName || ''
        },
        'courseName'
      )
    : undefined

  return (
    <div className="flex gap-4 flex-col">
      {/* Class Type Badge */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-base font-semibold">Class Type:</span>
        {isSubscriptionClass ? (
          <Badge variant="default" className="bg-blue-500 text-base px-3 py-1">
            Subscription Class
          </Badge>
        ) : isBootcampClass ? (
          <Badge variant="default" className="bg-green-500 text-base px-3 py-1">
            Bootcamp Class
          </Badge>
        ) : null}
      </div>

      {/* Bootcamp Class Configuration */}
      {isBootcampClass && (
        <>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid grid-cols-2 gap-4">
              <FormDatePicker
                label={FORM_LABEL[FORM_FIELD.CLASS_START_DATE]}
                name={FORM_FIELD.CLASS_START_DATE}
                required
              />
              <FormTimePicker
                name={FORM_FIELD.CLASS_START_TIME}
                label={FORM_LABEL[FORM_FIELD.CLASS_START_TIME]}
                required
                wrapperClass="items-end"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <FormDatePicker
                label={FORM_LABEL[FORM_FIELD.CLASS_END_DATE]}
                name={FORM_FIELD.CLASS_END_DATE}
                required
              />
              <FormTimePicker
                name={FORM_FIELD.CLASS_END_TIME}
                label={FORM_LABEL[FORM_FIELD.CLASS_END_TIME]}
                required
                wrapperClass="items-end"
              />
            </div>
          </div>
          <FormSwitch
            label="Show Text on Byline"
            name="showTextOnByline"
            description="Display custom text in the student class page's banner byline area (replaces instructor info for bootcamp classes)"
          />
          {showTextOnByline && (
            <FormTextArea
              label={FORM_LABEL[FORM_FIELD.BYLINE_TEXT]}
              name={FORM_FIELD.BYLINE_TEXT}
              placeholder={FORM_PLACEHOLDER[FORM_FIELD.BYLINE_TEXT]}
              className="resize-none min-h-[100px]"
            />
          )}
        </>
      )}

      {/* Subscription Class Configuration */}
      {isSubscriptionClass && (
        <>
          <FormSwitch
            label={FORM_LABEL[FORM_FIELD.SHOW_UPGRADE_TO_BOOTCAMP]}
            name={FORM_FIELD.SHOW_UPGRADE_TO_BOOTCAMP}
            description="Show upgrade promotion to a bootcamp course"
          />
          {showUpgradeToBootcamp && (
            <FormSelect
              label={FORM_LABEL[FORM_FIELD.RELATED_BOOTCAMP_COURSE_ID]}
              name={FORM_FIELD.RELATED_BOOTCAMP_COURSE_ID}
              placeholder={FORM_PLACEHOLDER[FORM_FIELD.RELATED_BOOTCAMP_COURSE_ID]}
              options={bootcampCourses}
              wrapperClass="space-y-2"
              defaultValue={relatedBootcampCourseOption}
            />
          )}
          <FormSwitch
            label={FORM_LABEL[FORM_FIELD.SHOW_INSTRUCTOR_ON_BYLINE]}
            name={FORM_FIELD.SHOW_INSTRUCTOR_ON_BYLINE}
            description="Display instructor information in the banner byline area"
          />
          {showInstructorOnByline && <SelectorCoach />}
        </>
      )}
    </div>
  )
}
