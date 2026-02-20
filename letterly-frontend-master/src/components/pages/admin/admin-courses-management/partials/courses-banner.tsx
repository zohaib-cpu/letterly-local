import { ProgramSelect } from './program-select'
import Banner from '@/components/common/banner/banner'

export const CoursesBanner = () => {
  return (
    <Banner title="Courses Management">
      <div className="flex items-center">
        <ProgramSelect />
      </div>
    </Banner>
  )
}
