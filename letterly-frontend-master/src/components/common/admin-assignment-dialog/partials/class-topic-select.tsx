import { FormSelect } from '@/components/common/form/components/form-select'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { useClassTopicSelector } from '../hooks/useClassTopicSelector'

export const ClassTopicSelect = ({ selectedClass }: { selectedClass?: number }) => {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isFetching,
    isError,
    error,
    isInitialLoad,
    handleSearch
  } = useClassTopicSelector(selectedClass)

  if (!selectedClass) {
    return (
      <FormSelect
        label={FORM_LABEL[FORM_FIELD.CLASS_TOPIC]}
        name={FORM_FIELD.CLASS_TOPIC}
        placeholder={FORM_PLACEHOLDER.CLASS_TOPIC_CLASS_FIRST}
        required
        options={[]}
        className="w-full"
        wrapperClass="space-y-2"
      />
    )
  }

  if (isError) return <ViewError error={error} />
  if (isInitialLoad && isLoading) return <ViewLoadingSelect label />

  return (
    <FormSelect
      isPopoverModal
      label={FORM_LABEL[FORM_FIELD.CLASS_TOPIC]}
      name={FORM_FIELD.CLASS_TOPIC}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.CLASS_TOPIC]}
      required
      options={data}
      onLoadMore={fetchNextPage}
      hasMore={hasNextPage}
      isLoading={!isInitialLoad && isFetching}
      infiniteScroll={true}
      searchQuery={true}
      onSearch={handleSearch}
      className="w-full"
      wrapperClass="space-y-2"
    />
  )
}
