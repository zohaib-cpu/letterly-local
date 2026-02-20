import { useQuery } from '@tanstack/react-query'
import { useOrganization } from '@/hooks/useOrganization'

interface MuxTokenResponse {
  token: string
  thumbnailToken: string
  videoId: string
}

export const useMuxToken = (playbackId?: string) => {
  const { organization } = useOrganization()

  return useQuery<MuxTokenResponse, Error>({
    queryKey: ['mux-playback-token', playbackId, organization],
    queryFn: async () => {
      if (!playbackId) {
        throw new Error('Playback ID is required to generate Mux token.')
      }

      const response = await fetch(`/api/${organization}/mux/generate-token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          videoId: playbackId,
          options: { type: 'video', expires: 3600 } // Token valid for 1 hour
        })
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to generate Mux playback token')
      }

      const tokenData = await response.json()
      return tokenData
    },
    enabled: !!playbackId,
    staleTime: 1000 * 60 * 30, // Token valid for 1 hour, refetch after 30 mins
    refetchOnWindowFocus: false
  })
}
