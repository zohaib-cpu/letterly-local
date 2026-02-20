'use client'

import React from 'react'
import Link from 'next/link'
import { useOrganization } from '@/hooks/useOrganization'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle, ArrowLeft } from 'lucide-react'

export default function SubscriptionSuccessPage() {
  const { organization } = useOrganization()

  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl">
      <div className="mb-6">
        <Button variant="outlined" asChild>
          <Link href={`/${organization}/student/profile?activeTab=subscription`}>
            <span className="flex items-center">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Subscription
            </span>
          </Link>
        </Button>
      </div>
      <Card>
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
          </div>
          <CardTitle className="text-2xl">Subscription Successful!</CardTitle>
          <CardDescription className="text-base mt-2">
            Thank you for subscribing. Your subscription is now active.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-gray-50 rounded-lg p-4 space-y-2">
            <p className="text-sm text-gray-600">
              <strong>What's next?</strong>
            </p>
            <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
              <li>You now have access to all subscription programs in your organization</li>
              <li>You can access premium content and assignments</li>
              <li>Your subscription will automatically renew at the end of the billing period</li>
            </ul>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
            <Button asChild>
              <Link href={`/${organization}/student/profile?activeTab=subscription`}>
                View Subscription
              </Link>
            </Button>
            <Button variant="outlined" asChild>
              <Link href={`/${organization}/student`}>Go to Dashboard</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
