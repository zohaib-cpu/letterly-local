import { UserPen } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { Routes } from '../../../../../data/routes'
import { URL_PARAMS } from '../../../../../data/url-params'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { ParentStudentModel } from '../../../../../services/models/ParentChildrenModel'
import { Button } from '../../../../ui/button'
import { ActionRequiredBanner } from './action-required-banner'

export const StudentInvitationBanner: React.FC<{ parentChildrenData: ParentStudentModel }> = (
  props
) => {
  const { parentChildrenData } = props
  const { organization } = useOrganization()

  if (parentChildrenData.isEmpty) {
    return (
      <ActionRequiredBanner
        icon={UserPen}
        title="Add students"
        content={
          <>
            <Button variant="link" className="text-md p-0 text-secondary-100 hover:text-white">
              <Link
                href={`/${organization}${Routes.PARENT_PROFILE}?${URL_PARAMS.ACTIVE_TAB}=students`}
              >
                Please click here to add students. You currently have no students invited.
              </Link>
            </Button>
          </>
        }
      />
    )
  }

  return (
    <ActionRequiredBanner
      icon={UserPen}
      title="Add students"
      content={
        <div>
          You have <b>{parentChildrenData.invitationCounts} invitations</b> sent to students, but
          none have logged in. This continues to be displayed until there is at least one student
          invited, and successfully registered.
        </div>
      }
    />
  )
}
