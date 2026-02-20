import { createDocumentUrl } from '@/utils/create-document-url'
import Banner from '@/components/common/banner/banner'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingBanner } from '@/components/common/view-loading/view-loading-banner'
import React from 'react'
import { useClassData } from '../hooks/useClassData'
import { useSubscriptionClass } from '../hooks/useSubscriptionClass'
import { ClassDescription } from './class-description'
import { CoachInformation } from './coach-information'

export const BannerClassroom: React.FC = () => {
  const { rawData, isPending, isError, error, organization } = useClassData()
  const { isSubscriptionClass } = useSubscriptionClass()
  const bylineText = (rawData as any)?.bylineText

  if (isPending) {
    return <ViewLoadingBanner />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  if (!rawData) {
    return null
  }

  const { largePicture } = rawData

  const imageUrl =
    largePicture && 'id' in largePicture
      ? createDocumentUrl(organization, largePicture.id)
      : undefined

  // For bootcamp classes: show bylineText if set
  const renderProfileInfo = !isSubscriptionClass && bylineText ? (
    <div className="absolute -bottom-12 left-8 lg:left-12">
      <div className="flex flex-col">
        <span className="text-sm font-medium text-gray-700">About This Class</span>
        <span className="text-base font-semibold text-gray-900 whitespace-pre-wrap">
          {bylineText}
        </span>
      </div>
    </div>
  ) : null

  return (
    <Banner
      imageUrl={imageUrl}
      title={rawData.className}
      renderProfileInfo={renderProfileInfo}
      fullWidth={true}
      bottomContent={
        <div className="flex flex-col">
          <ClassDescription />
          <CoachInformation />
        </div>
      }
    />
  )
}
