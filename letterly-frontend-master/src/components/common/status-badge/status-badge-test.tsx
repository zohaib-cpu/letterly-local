import React from 'react'
import { StatusBadge } from './status-badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

/**
 * Test component to demonstrate StatusBadge consistency detection
 * This component shows examples of both consistent and inconsistent data
 */
export const StatusBadgeTest: React.FC = () => {
  const testCases = [
    {
      title: 'Consistent - Active',
      isActive: true,
      userLinkStatus: 'ACTIVE',
      description: 'Both fields indicate active status'
    },
    {
      title: 'Consistent - Inactive',
      isActive: false,
      userLinkStatus: 'INACTIVE',
      description: 'Both fields indicate inactive status'
    },
    {
      title: 'Inconsistent - Active vs Inactive',
      isActive: true,
      userLinkStatus: 'INACTIVE',
      description: 'active=true but userLinkStatus=INACTIVE'
    },
    {
      title: 'Inconsistent - Inactive vs Active',
      isActive: false,
      userLinkStatus: 'ACTIVE',
      description: 'active=false but userLinkStatus=ACTIVE'
    },
    {
      title: 'Edge Case - Active with null status',
      isActive: true,
      userLinkStatus: undefined,
      description: 'active=true but userLinkStatus is undefined'
    },
    {
      title: 'Edge Case - Inactive with null status',
      isActive: false,
      userLinkStatus: undefined,
      description: 'active=false but userLinkStatus is undefined'
    }
  ]

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-2xl font-bold">StatusBadge Consistency Detection Test</h2>
      <p className="text-gray-600">
        This component demonstrates how the StatusBadge detects inconsistencies between the{' '}
        <code>active</code> boolean field and the <code>userLinkStatus.status</code> field.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {testCases.map((testCase, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle className="text-lg">{testCase.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-gray-600">{testCase.description}</p>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Status:</span>
                <StatusBadge
                  fallbackActive={testCase.isActive}
                  userLinkStatusId={
                    testCase.userLinkStatus === 'ACTIVE'
                      ? 1
                      : testCase.userLinkStatus === 'INACTIVE'
                        ? 2
                        : undefined
                  }
                />
              </div>
              <div className="text-xs text-gray-500 space-y-1">
                <div>active: {String(testCase.isActive)}</div>
                <div>userLinkStatus: {testCase.userLinkStatus || 'undefined'}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
