import Banner from '@/components/common/banner/banner'
import { BannerInitials } from './banner-initials'
import { useAdminSpecificStudent } from '@/services/query/useAdminSpecificStudent'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingBanner } from '@/components/common/view-loading/view-loading-banner'
import { format } from 'date-fns'
import { useOrganization } from '@/hooks/useOrganization'
import { useStudentId } from '@/hooks/useStudentId'

export const BannerSpecificStudent = () => {
  const { organization } = useOrganization()
  const { studentId } = useStudentId()
  const { data, isPending, isError, error } = useAdminSpecificStudent([
    String(studentId),
    organization
  ])

  if (isPending) {
    return <ViewLoadingBanner />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <Banner
      renderProfileInfo={
        <div className="absolute -bottom-[48px] left-5">
          <BannerInitials
            initials={data.studentInitials}
            name={data.rawData.fullUserName}
            subtitle={`Letterly | Creation date: ${format(new Date(data.rawData.createdAt), 'MM/dd/yyyy')}`}
          />
        </div>
      }
    />
  )
}
