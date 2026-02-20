import { FormSelect } from '@/components/common/form/components/form-select'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { ViewError } from '@/components/common/view-error/view-error'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../../shared/consts'
import { useKnowledgePointSelectorOptions } from '../hooks/useKnowledgePointSelector'

export const KnowledgePointSelector = () => {
  const {
    data: allKnowledgePoints,
    isError,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    handleSearch,
    isInitialLoad,
    isFetching
  } = useKnowledgePointSelectorOptions()

  if (isError) return <ViewError error={error} />
  if (isInitialLoad && isLoading) return <ViewLoadingSelect label />

  return (
    <FormSelect
      isPopoverModal
      label={FORM_LABEL[FORM_FIELD.KNOWLEDGE_POINT]}
      name={FORM_FIELD.KNOWLEDGE_POINT}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.KNOWLEDGE_POINT]}
      options={allKnowledgePoints.options}
      groups={allKnowledgePoints.groups}
      required
      className="w-full"
      onSearch={handleSearch}
      onLoadMore={fetchNextPage}
      isLoading={!isInitialLoad && isFetching}
      hasMore={hasNextPage}
      infiniteScroll={true}
      searchQuery={true}
    />
  )
}
