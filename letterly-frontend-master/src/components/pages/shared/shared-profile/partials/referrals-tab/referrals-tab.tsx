import { FullSharingFormWidget } from '@/components/common/viral-loops/full-sharing-form-widget'
import { FullProgressWidget } from '@/components/common/viral-loops/full-progress-widget'
import { useViralLoops } from '@/components/common/viral-loops/useViralLoops'

export const ReferralsTab = () => {
  const { viralLoopsReferrer } = useViralLoops()

  if (viralLoopsReferrer === null) {
    return <p className="text-base ">Referral data is initializing, please refresh the page.</p>
  }

  return (
    <>
      <h2 className="text-base">
        With Letterly Academy&apos;s referral program, you can give your friends a $50 discount on
        their first Letterly course, and earn $50 for each successful referral – plus special
        milestones after reaching 4 referrals! Check your progress below
      </h2>
      <div className="mt-6">
        <FullProgressWidget popup={false} />
        <div className="mt-6"></div>
        <FullSharingFormWidget popup={false} />
      </div>
    </>
  )
}
