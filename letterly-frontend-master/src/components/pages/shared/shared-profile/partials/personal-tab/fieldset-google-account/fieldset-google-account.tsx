import { useUserProfile } from '../../../../../../../services/query/useUserProfile'
import { useParentChildDetails } from '../../../../../../../hooks/useParentChildDetails'
import { Card, CardContent, CardHeader, CardTitle } from '../../../../../../ui/card'
import { Button } from '../../../../../../ui/button'
import { LinkIcon } from 'lucide-react'
import React, { useState } from 'react'
import Script from 'next/script'
import GoogleIcon from '../../../../../../../assets/google-sso.svg'
import { GoogleAccountModal } from './partials/google-account-modal'
import { UnlinkGoogleAccount } from './partials/unlink-google-account'
import { ViewError } from '@/components/common/view-error/view-error'
import { Skeleton } from '@/components/ui/skeleton'
import { useGoogleScriptManager } from './hooks/useGoogleScriptManager'

export const FieldsetGoogleAccount = () => {
  const { parentHeaders, isParentChildScope } = useParentChildDetails()
  const [isModalOpen, setIsModalOpen] = useState(false)

  const { handleScriptLoad, handleScriptError } = useGoogleScriptManager()

  const { data, isError, error, isPending } = useUserProfile([
    {
      headers: parentHeaders
    }
  ])

  if (isError) {
    return <ViewError error={error} />
  }

  if (isPending) {
    return (
      <>
        <Card className="mb-6 p-4 rounded-lg">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-medium flex items-center gap-2">
              <GoogleIcon className="h-8" />
              Google Account
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <Skeleton className="h-4 w-64 mb-2" />
                <Skeleton className="h-3 w-32" />
              </div>
              <Skeleton className="h-9 w-32" />
            </div>
          </CardContent>
        </Card>
      </>
    )
  }

  const googleUserId = data.rawData.googleUserId
  const isLinked = googleUserId && googleUserId !== null

  const handleLinkClick = () => {
    setIsModalOpen(true)
  }

  return (
    <>
      <Script
        src="https://accounts.google.com/gsi/client"
        onLoad={handleScriptLoad}
        onError={handleScriptError}
        strategy="afterInteractive"
      />

      <Card className="mb-6 p-4 rounded-lg">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-medium flex items-center gap-2">
            <GoogleIcon className="h-8" />
            Google Account
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <p className="text-sm text-gray-600 mb-2">
                {isLinked
                  ? 'Your Google account is connected'
                  : 'Connect your Google account for easier access'}
              </p>
              {isLinked && <p className="text-xs text-gray-500">Google ID: {googleUserId}</p>}
            </div>

            <div className="flex gap-2">
              {isLinked ? (
                <UnlinkGoogleAccount disabled={isParentChildScope} />
              ) : (
                <Button
                  onClick={handleLinkClick}
                  disabled={isParentChildScope}
                  className="flex items-center gap-2"
                >
                  <LinkIcon className="h-4 w-4" />
                  Link Google Account
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <GoogleAccountModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
