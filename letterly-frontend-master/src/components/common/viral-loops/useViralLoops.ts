import { useUserProfile } from '@/services/query/useUserProfile'
import { useState, useEffect, useRef } from 'react'
import { catchAxiosError } from '@/utils/catch-axios-error'

const MAX_ATTEMPS = 3
const RETRY_DELAY = 2000

interface Campaign {
  logout: () => Promise<void>
}

export const useViralLoops = () => {
  const { data, isPending, isError } = useUserProfile([])

  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [viralLoopsCampaign, setViralLoopsCampaign] = useState<Campaign>()
  const [isApiUserDataReady, setIsApiUserDataReady] = useState(false)
  const retryAttempt = useRef(0)

  useEffect(() => {
    if (isPending || isError) return

    setIsApiUserDataReady(true)
  }, [isPending, isError])

  useEffect(() => {
    if (!isApiUserDataReady) return

    const userData = data?.viralLoopsAuth

    if (!userData?.email) return

    const loginUser = async (campaign: any) => {
      try {
        await campaign.identify({
          email: userData.email,
          firstname: userData.firstname || '',
          lastname: userData.lastname || ''
        })

        setIsLoggedIn(true)
      } catch (error) {
        console.error('ViralLoops identify failed', catchAxiosError(error))
      }
    }

    const initViralLoops = async () => {
      if (retryAttempt.current >= MAX_ATTEMPS) {
        console.log('Viral loops initialization failed after maximum attempts')
        return
      }

      retryAttempt.current += 1

      try {
        await new Promise((resolve) => setTimeout(resolve, 500))
        const campaign: { logout: () => Promise<void> } = await window.ViralLoops.getCampaign()

        if (campaign) {
          setViralLoopsCampaign(campaign)
          await loginUser(campaign)
        } else {
          setTimeout(initViralLoops, RETRY_DELAY)
        }
      } catch (error) {
        console.error('ViralLoops initialization error', catchAxiosError(error))
      }
    }

    const handleVlReady = () => {
      initViralLoops()
      window.removeEventListener('vlReady', handleVlReady)
    }

    if (window.ViralLoops) {
      initViralLoops()
    } else {
      window.addEventListener('vlReady', handleVlReady)
    }

    return () => {
      window.removeEventListener('vlReady', handleVlReady)
    }
  }, [isApiUserDataReady])

  return {
    isLoggedIn: isLoggedIn || false,
    campaign: viralLoopsCampaign,
    viralLoopsReferrer: data?.rawData?.viralLoopsReferrer || null
  }
}
