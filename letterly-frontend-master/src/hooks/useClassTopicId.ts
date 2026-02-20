import { useSearchParams } from 'next/navigation'
import { URL_PARAMS } from '@/data/url-params'

export const useClassTopicId = () => {
  const searchParams = useSearchParams()
  const classTopicId = searchParams.get(URL_PARAMS.CLASS_TOPIC_ID)

  return {
    classTopicId: classTopicId ? Number(classTopicId) : null
  }
}
