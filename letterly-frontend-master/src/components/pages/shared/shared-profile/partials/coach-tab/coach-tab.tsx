'use client'

import { ViewError } from 'components/common/view-error/view-error'
import { useOrganization } from 'hooks/useOrganization'
import React, { useState } from 'react'
import { useParentChildDetails } from '../../../../../../hooks/useParentChildDetails'
import { Button } from '../../../../../ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from '../../../../../ui/dialog'
import InformationCard from '../../../../student/student-dashboard/partials/informations/information-card'
import { useUserEffectiveCoaches } from '@/services/query/useUserEffectiveCoaches'
import Pagination from '@/components/common/pagination/pagination'
import { useFiltersContext } from '@/context/filters/filters-provider'
import { CoachDto, RelationshipDto } from '@/services/LetterlyApi'
import { ViewLoadingBioCoaches } from '@/components/common/view-loading/view-loading-bio-coaches'

const TAKE = 3

export const CoachTab = () => {
  const { organization } = useOrganization()
  const { parentHeaders } = useParentChildDetails()
  const { page, setPage } = useFiltersContext()
  const [selectedCoach, setSelectedCoach] = useState<CoachDto | null>(null)
  const [isOpen, setIsOpen] = useState(false)

  const { data, isError, isPending, error } = useUserEffectiveCoaches([
    organization,
    {
      page: page,
      take: TAKE
    },
    {
      headers: parentHeaders
    }
  ])

  if (isPending) {
    return <ViewLoadingBioCoaches />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  const handleContactCoach = (coach: CoachDto) => {
    setSelectedCoach(coach)
    setIsOpen(true)
  }

  const renderRelationshipDetails = (relationships: RelationshipDto[]) => {
    if (!relationships || relationships.length === 0) {
      return <span className="text-gray-500 text-sm">No details available</span>
    }

    return relationships.map((relationship, index) => {
      return (
        <div key={index} className="mb-3">
          <span className="inline-block px-2 py-1 rounded bg-gray-100 text-gray-800 text-xs font-medium mb-2">
            {relationship.type}
          </span>

          {relationship.classes && relationship.classes.length > 0 && (
            <div className="mb-2">
              <p className="text-xs font-semibold text-gray-600">Classes:</p>
              <ul className="list-disc list-inside text-xs text-gray-600 ml-2">
                {relationship.classes.map((className, idx) => (
                  <li key={idx}>{className}</li>
                ))}
              </ul>
            </div>
          )}

          {relationship.lessons && relationship.lessons.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-gray-600">Lessons:</p>
              <ul className="list-disc list-inside text-xs text-gray-600 ml-2">
                {relationship.lessons.map((lessonName, idx) => (
                  <li key={idx}>{lessonName}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )
    })
  }

  // @ts-expect-error - types
  const formatRelationshipTitle = (coach) => {
    if (!coach.relationships || coach.relationships.length === 0) {
      return 'Your Coach'
    }

    // @ts-expect-error - types
    const types = coach.relationships.map((rel) => rel.type)
    return types.join(', ')
  }

  return (
    <>
      <div className="space-y-6 px-1">
        {data.rawData.map((coach, index) => (
          <div
            // @ts-expect-error - types
            key={coach.id || index}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            <div className="p-6">
              <div className="flex flex-col space-y-6">
                <div className="flex flex-col sm:flex-row items-start">
                  <div className="w-full sm:w-[180px] sm:flex-shrink-0 sm:mr-6">
                    <InformationCard
                      className="mb-0"
                      // @ts-expect-error - types
                      title={`${coach.firstName} ${coach.lastName}`}
                      // @ts-expect-error - types
                      profilePicture={coach?.profilePicture}
                      initials={data.getUserInitials(index)}
                      description={formatRelationshipTitle(coach)}
                      href={'#'}
                    />
                    <div className="flex justify-center mt-4">
                      {/* @ts-expect-error - types */}
                      <Button onClick={() => handleContactCoach(coach)}>Contact coach</Button>
                    </div>
                  </div>

                  <div className="flex-1 mt-4 sm:mt-0">
                    {/* @ts-expect-error - types */}
                    <div>{renderRelationshipDetails(coach.relationships)}</div>
                  </div>
                </div>

                <div className="w-full border-t pt-4">
                  <p className="text-sm text-gray-700">
                    {/* @ts-expect-error - types */}
                    {coach?.bioDescription || 'No bio available'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <Pagination
          currentPage={page}
          totalPages={data.totalPages}
          pageSize={TAKE}
          totalRecords={data.totalRecords}
          onPageChange={(page) => setPage(page)}
        />
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>
              {selectedCoach ? `Contact ${selectedCoach.firstName}` : 'Contact coach'}
            </DialogTitle>
            <DialogDescription className="sr-only">
              Contact form for communicating with your coach
            </DialogDescription>
          </DialogHeader>
          <div>Coming soon...</div>
        </DialogContent>
      </Dialog>
    </>
  )
}
