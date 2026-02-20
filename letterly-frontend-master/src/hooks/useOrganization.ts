import { useParams } from 'next/navigation'

export function useOrganization(): { organization: string } {
  const params = useParams()

  return {
    organization: params.organization as string
  }
}
