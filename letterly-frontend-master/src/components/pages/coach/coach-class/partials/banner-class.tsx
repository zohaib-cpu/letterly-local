import Banner from '../../../../common/banner/banner'
import { ViewError } from '../../../../common/view-error/view-error'
import { ViewLoadingBanner } from '../../../../common/view-loading/view-loading-banner'
import { useClassId } from '../../../../../hooks/useClassId'
import { useOrganization } from '../../../../../hooks/useOrganization'
import React from 'react'
import { useClass } from '../../../../../services/query/useClass'
import { createDocumentUrl } from '@/utils/create-document-url'

export const BannerClass: React.FC = () => {
  const { organization } = useOrganization()
  const { classId } = useClassId()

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
    />
  )
}
