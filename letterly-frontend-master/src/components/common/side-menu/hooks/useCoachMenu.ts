import { COACH_MENU_LABELS } from 'data/labels'
import { Bookmark, LayoutGrid, PieChart, User, List } from 'lucide-react'
import { Params } from 'next/dist/shared/lib/router/utils/route-matcher'
import React, { useState } from 'react'

import { Routes } from 'data/routes'
import { useCoachClasses } from '../../../../services/query/useCoachClasses'
import { slugify } from 'utils/slugify'

import { MenuDropdownElementProps, MenuItems } from '../types'
import { format } from 'date-fns'
import { URL_PARAMS } from '@/data/url-params'
import { ViewLoadingDropdown } from '../../view-loading/view-loading-dropdown'

export function useCoachMenu({ params }: { params: Params }): MenuItems {
  const { organization } = params
  const [shouldFetchClasses, setShouldFetchClasses] = useState(false)

  const {
    data: classesData,
    isPending: isClassesQueryPending,
    isError: isClassesQueryError
  } = useCoachClasses(
    [
      organization,
      {
        closed: false,
        active: true,
        take: 2
      }
    ],
    {
      enabled: shouldFetchClasses
    }
  )

  const loadClassesData = () => {
    setShouldFetchClasses(true)
  }

  const isClassesPending = shouldFetchClasses && isClassesQueryPending
  const isClassesError = shouldFetchClasses && isClassesQueryError

  const getTodayDate = () => format(new Date(), 'yyyy-MM-dd')

  const classesLoadingSkeleton: MenuDropdownElementProps = {
    id: 'loading-classes-skeleton',
    component: React.createElement(ViewLoadingDropdown, { itemCount: 2 })
  }

  const mappedClasses: MenuDropdownElementProps[] =
    shouldFetchClasses && classesData?.rawData
      ? classesData.rawData.map((singleClass) => ({
          id: `${Routes.COACH_CLASSROOM_GUIDES}-${singleClass.id}`,
          label: singleClass.className,
          href: `/${organization}${Routes.COACH_CLASSROOM_GUIDES}/${slugify(singleClass.className)}?classId=${singleClass.id}`
        }))
      : []

  const classesDropdownElements = isClassesPending
    ? [classesLoadingSkeleton]
    : isClassesError
      ? [{ id: 'error-classes', label: 'Failed to load classes' }]
      : mappedClasses

  const allClassroomGuidesElement: MenuDropdownElementProps = {
    id: `${Routes.COACH_CLASSROOM_GUIDES}-all`,
    label: COACH_MENU_LABELS.CLASSROOM_GUIDES_ALL,
    href: `/${organization}${Routes.COACH_CLASSROOM_GUIDES}`
  }

  const classesDropdownFinal = [...classesDropdownElements, allClassroomGuidesElement]

  return {
    menuItems: [
      {
        id: Routes.COACH_DASHBOARD,
        icon: React.createElement(LayoutGrid, { height: 12 }),
        label: COACH_MENU_LABELS.DASHBOARD,
        href: '#',
        dropdownElement: [
          {
            id: `${Routes.COACH_DASHBOARD}-dueTodayParam`,
            label: COACH_MENU_LABELS.ASSIGNMENTS_DUE_DATE,
            href: `/${organization}${Routes.COACH_DASHBOARD}?feedbackDateTo=${getTodayDate()}`
          },
          {
            id: `${Routes.COACH_DASHBOARD}-all`,
            label: COACH_MENU_LABELS.ASSIGNMENTS,
            href: `/${organization}${Routes.COACH_DASHBOARD}?${URL_PARAMS.ASSIGNMENT_STATUS}`
          },
          {
            id: `${Routes.COACH_ACITVITY_HISTORY}-all`,
            label: COACH_MENU_LABELS.ASSIGNMENTS_ACITVITY_HISTORY,
            href: `/${organization}${Routes.COACH_ACITVITY_HISTORY}`
          }
        ]
      },
      {
        id: Routes.COACH_CLASSROOM_GUIDES,
        icon: React.createElement(List, { height: 12 }),
        label: 'Classroom guides',
        href: '#',
        dropdownElement: classesDropdownFinal,
        metadata: {
          onInteraction: loadClassesData
        }
      },
      {
        id: Routes.COACH_STUDENTS,
        icon: React.createElement(PieChart, { height: 12 }),
        label: COACH_MENU_LABELS.STUDENTS,
        href: `/${organization}${Routes.COACH_STUDENTS}`
      },
      {
        id: Routes.COACH_INSIGHTS,
        icon: React.createElement(Bookmark, { height: 12 }),
        label: COACH_MENU_LABELS.INSIGHTS,
        href: `/${organization}${Routes.COACH_INSIGHTS}`
      },
      {
        id: Routes.COACH_BOOKMARKS,
        icon: React.createElement(User, { height: 12 }),
        label: COACH_MENU_LABELS.BOOKMARKS,
        href: `/${organization}${Routes.COACH_BOOKMARKS}`
      }
    ],
    isPending: false,
    isError: false
  }
}
