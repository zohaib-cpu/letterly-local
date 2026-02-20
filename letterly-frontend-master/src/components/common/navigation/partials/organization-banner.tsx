import { getOrganizationConfiguration } from '@/lib/api'
import { createDocumentUrl } from '@/utils/create-document-url'
import Image from 'next/image'
import { BackgroundBannerSVG } from './background-banner-svg'

interface OrganizationBannerProps {
  params: {
    organization?: string
  }
}

export const OrganizationBanner = async ({ params }: OrganizationBannerProps) => {
  try {
    if (!params.organization) {
      return <BackgroundBannerSVG />
    }

    const config = await getOrganizationConfiguration(params.organization)

    const banner = config.data?.banner

    const imageUrl =
      banner && typeof banner === 'object' && 'id' in banner
        ? createDocumentUrl(params.organization, banner.id)
        : undefined

    return (
      <div className="absolute inset-0 w-full h-[107px]">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={`${params.organization} banner`}
            fill
            sizes="100vw"
            priority
            className="object-cover w-full h-full"
          />
        ) : (
          <BackgroundBannerSVG />
        )}
      </div>
    )
  } catch (error) {
    console.error('Error fetching organization banner data:', error)
    return <BackgroundBannerSVG />
  }
}
