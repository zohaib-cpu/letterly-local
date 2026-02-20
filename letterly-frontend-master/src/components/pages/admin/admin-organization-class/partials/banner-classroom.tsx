import React from 'react'
import Banner from '../../../../common/banner/banner'
import { SelectClass } from './select-class'
import { useClassId } from '@/hooks/useClassId'
import { useClass } from '@/services/query/useClass'
import { useOrganization } from '@/hooks/useOrganization'
import { ViewLoadingBanner } from '@/components/common/view-loading/view-loading-banner'
import { ViewError } from '@/components/common/view-error/view-error'
import { createDocumentUrl } from '@/utils/create-document-url'

export const BannerClassroom = () => {
  const { classId } = useClassId()
  const { organization } = useOrganization()
  const { data, isPending, isError, error } = useClass([classId, organization])

  if (isPending) {
    return <ViewLoadingBanner />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  const { largePicture } = data.rawData

  const imageUrl =
    largePicture && 'id' in largePicture
      ? createDocumentUrl(organization, largePicture.id)
      : undefined

  return (
    <Banner
      title={data.rawData.className}
      description={data.rawData.description}
      imageUrl={imageUrl}
    >
      <div className="flex items-center gap-2">
        <SelectClass
          prefillClass={{
            id: data.rawData.id,
            className: data.rawData.className
          }}
        />
      </div>
    </Banner>
  )
}

export default BannerClassroom
