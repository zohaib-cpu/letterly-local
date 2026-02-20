import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { useOrganization } from '@/hooks/useOrganization'
import { useSubmitCreateDocumentPublish } from './hooks/useSubmitCreateDocumentPublish'
import { useDocumentTagsTypes } from '@/services/query/useDocumentTagsTypes'
import { useGetDocumentsTagsById } from '@/services/query/useGetDocumentsTagsById'
import { ViewLoadingBanner } from '@/components/common/view-loading/view-loading-banner'
import { ViewError } from '@/components/common/view-error/view-error'
import { FormContent } from './partials/form-content'

export const PublicationDialog = () => {
  const { dialogData } = useDialogContext<any>()
  const { id } = dialogData
  const { organization } = useOrganization()
  const submitPublication = useSubmitCreateDocumentPublish()

  // TODO: we need to check hardcoded takes - where number may be higher
  const {
    data: tagsData,
    isPending: isTagsPending,
    isError: isTagsError,
    error: tagsError
  } = useDocumentTagsTypes([organization, { take: 50 }])

  const {
    data: documentTags,
    isPending: isDocumentTagsPending,
    isError: isDocumentTagsError,
    error: documentTagsError
  } = useGetDocumentsTagsById([id, organization, { documentLinkIdTypeId: '4' }])

  const isLoading = isTagsPending || isDocumentTagsPending
  const isError = isTagsError || isDocumentTagsError
  const error = tagsError || documentTagsError

  if (isLoading) {
    return <ViewLoadingBanner />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <FormContent tagsData={tagsData} documentTags={documentTags} onSubmit={submitPublication} />
  )
}
