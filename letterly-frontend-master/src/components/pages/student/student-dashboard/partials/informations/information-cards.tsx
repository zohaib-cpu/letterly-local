import { URL_PARAMS } from '../../../../../../data/url-params'
import { useParentChildDetails } from '../../../../../../hooks/useParentChildDetails'
import { useScope } from '../../../../../../hooks/useScope'
import { ErnieButton } from './ernie-chat'
import InformationCard from './information-card'
import KnowledgeBaseImage from 'public/knowledge-base.webp'

import { Routes } from 'data/routes'
import { useOrganization } from '@/hooks/useOrganization'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { ViewLoadingInformationCards } from '@/components/common/view-loading/view-loading-information-cards'
import { useUserProfileCoach } from '@/services/query/useUserProfileCoach'

export default function InformationCards() {
  const { organization } = useOrganization()
  const { parentHeaders } = useParentChildDetails()
  const { currentScope } = useScope()
  const { data, isPending, isError, error } = useUserProfileCoach([
    organization,
    {
      headers: parentHeaders
    }
  ])

  if (isPending) {
    return <ViewLoadingInformationCards />
  }

  if (isError) {
    return catchAxiosError(error)
  }

  return (
    <section>
      <h2 className="text-base font-bold mb-2">My Team</h2>
      <div className="grid grid-cols-3 gap-2 lg:gap-8">
        {data.rawData && (
          <InformationCard
            title={data.rawData.firstName}
            description="Your Coach"
            // @ts-expect-error - api types
            profilePicture={data.rawData.profilePicture || null}
            initials={data.userInitials}
            href={`${currentScope}/${Routes.CURRENT_SCOPE_PROFILE}?${URL_PARAMS.ACTIVE_TAB}=coach`}
          />
        )}
        <ErnieButton />
        <InformationCard
          href="https://letterly.zendesk.com/hc/en-us"
          title="Support"
          isExternalLink
          description="Knowledge Base"
          imageSrc={KnowledgeBaseImage}
        />
      </div>
    </section>
  )
}
