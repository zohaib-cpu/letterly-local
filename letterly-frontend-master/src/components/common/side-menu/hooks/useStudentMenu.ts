import { STUDENT_MENU_LABELS } from 'data/labels'
import { Bookmark, LayoutGrid, PieChart, List, FileText } from 'lucide-react'
import { Params } from 'next/dist/shared/lib/router/utils/route-matcher'
import React, { useState } from 'react'

import { Routes } from 'data/routes'
import { URL_PARAMS } from '../../../../data/url-params'
import { slugify } from 'utils/slugify'
import { MenuDropdownElementProps, MenuItems, MenuElementProps } from '../types'
import { useStudentAssignmentsMenu } from '@/services/query/useStudentAssignmentsMenu'
import { ViewLoadingDropdown } from '../../view-loading/view-loading-dropdown'
import { useStudentClassesMenu } from '@/services/query/useStudentClassesMenu'

export function useStudentMenu({ params }: { params: Params }): MenuItems {
  const { organization } = params
  const [shouldFetchClasses, setShouldFetchClasses] = useState(false)
  const [shouldFetchAssignments, setShouldFetchAssignments] = useState(false)

  const {
    data: classesData,
    isPending: isClassesQueryPending,
    isError: isClassesQueryError
  } = useStudentClassesMenu([organization], {
    enabled: shouldFetchClasses
  })

  const {
    data: assignmentsData,
    isPending: isAssignmentsQueryPending,
    isError: isAssignmentsQueryError
  } = useStudentAssignmentsMenu([organization], {
    enabled: shouldFetchAssignments
  })

  const loadClassesData = () => {
    setShouldFetchClasses(true)
  }

  const loadAssignmentsData = () => {
    setShouldFetchAssignments(true)
  }

  const isClassesPending = shouldFetchClasses && isClassesQueryPending
  const isAssignmentsPending = shouldFetchAssignments && isAssignmentsQueryPending
  const isClassesError = shouldFetchClasses && isClassesQueryError
  const isAssignmentsError = shouldFetchAssignments && isAssignmentsQueryError

  const classesLoadingSkeleton: MenuDropdownElementProps = {
    id: 'loading-classes-skeleton',
    component: React.createElement(ViewLoadingDropdown, { itemCount: 2 })
  }

  const assignmentsLoadingSkeleton: MenuDropdownElementProps = {
    id: 'loading-assignments-skeleton',
    component: React.createElement(ViewLoadingDropdown, { itemCount: 3 })
  }

  const mappedClasses: MenuDropdownElementProps[] =
    shouldFetchClasses && classesData?.rawData
      ? classesData.rawData.map((singleClass) => ({
          id: `${Routes.STUDENT_CLASSROOM}-${singleClass.id}`,
          label: singleClass.className,
          href: `/${organization}${Routes.STUDENT_CLASSROOM}/${slugify(singleClass.className)}?${URL_PARAMS.CLASS_ID}=${singleClass.id}`
        }))
      : []

  const mappedAssignments: MenuDropdownElementProps[] =
    shouldFetchAssignments && assignmentsData?.assignmentActive
      ? assignmentsData.rawData.map((singleAssignment) => {
          const params = new URLSearchParams({
            [URL_PARAMS.ASSIGNMENT_ID]: singleAssignment.id?.toString(),
            [URL_PARAMS.PAGE]: '1',
            [URL_PARAMS.SEARCH]: singleAssignment.assignmentName
          })

          return {
            id: `${Routes.STUDENT_ASSIGNMENTS}-${singleAssignment.id}`,
            label: singleAssignment.assignmentName,
            description: `${singleAssignment.round ? singleAssignment.round : 0}/${singleAssignment.maxRounds} Rounds`,
            href: `/${organization}${Routes.STUDENT_ASSIGNMENTS}?${params}`
          }
        })
      : []

  const classesDropdownElements = isClassesPending
    ? [classesLoadingSkeleton]
    : isClassesError
      ? [{ id: 'error-classes', label: 'Failed to load classes' }]
      : mappedClasses

  const assignmentsDropdownElements = isAssignmentsPending
    ? [assignmentsLoadingSkeleton]
    : isAssignmentsError
      ? [{ id: 'error-assignments', label: 'Failed to load assignments' }]
      : mappedAssignments

  const allClassesElement: MenuDropdownElementProps = {
    id: Routes.STUDENT_CLASSROOM,
    label: STUDENT_MENU_LABELS.ALL_CLASSES,
    href: `/${organization}${Routes.STUDENT_CLASSROOM}`
  }

  const allAssignmentsElement: MenuDropdownElementProps = {
    id: Routes.STUDENT_ASSIGNMENTS,
    label: STUDENT_MENU_LABELS.ASSIGNMENTS,
    href: `/${organization}${Routes.STUDENT_ASSIGNMENTS}`
  }

  const assignmentsHistoryElement: MenuDropdownElementProps = {
    id: Routes.STUDENT_ASSIGNMENTS_ACITVITY_HISTORY,
    label: STUDENT_MENU_LABELS.ASSIGNMENTS_ACITVITY_HISTORY,
    href: `/${organization}${Routes.STUDENT_ASSIGNMENTS_ACITVITY_HISTORY}`
  }

  const classesDropdownFinal = [...classesDropdownElements, allClassesElement]
  const assignmentsDropdownFinal = [
    ...assignmentsDropdownElements,
    allAssignmentsElement,
    assignmentsHistoryElement
  ]

  const menuItems: MenuElementProps[] = [
    {
      id: Routes.STUDENT_DASHBOARD,
      icon: React.createElement(LayoutGrid, { height: 12 }),
      label: STUDENT_MENU_LABELS.DASHBOARD,
      href: `/${organization}${Routes.STUDENT_DASHBOARD}`
    },
    {
      id: Routes.STUDENT_CLASSROOM,
      icon: React.createElement(List, { height: 12 }),
      label: STUDENT_MENU_LABELS.CLASSROOM,
      href: '#',
      dropdownElement: classesDropdownFinal,
      metadata: {
        onInteraction: loadClassesData
      }
    },
    {
      id: Routes.STUDENT_ASSIGNMENTS,
      icon: React.createElement(FileText, { height: 12 }),
      label: STUDENT_MENU_LABELS.MY_ASSIGNMENTS,
      href: '#',
      dropdownElement: assignmentsDropdownFinal,
      metadata: {
        onInteraction: loadAssignmentsData
      }
    },
    {
      id: Routes.STUDENT_INSIGHTS,
      icon: React.createElement(PieChart, { height: 12 }),
      label: STUDENT_MENU_LABELS.INSIGHTS,
      href: '#',
      dropdownElement: [
        {
          id: Routes.STUDENT_INSIGHTS,
          label: STUDENT_MENU_LABELS.INSIGHTS,
          href: `/${organization}${Routes.STUDENT_INSIGHTS}`
        } as MenuDropdownElementProps
      ]
    },
    {
      id: Routes.STUDENT_BOOKMARKS,
      icon: React.createElement(Bookmark, { height: 12 }),
      label: STUDENT_MENU_LABELS.BOOKMARKS,
      href: `/${organization}${Routes.STUDENT_BOOKMARKS}`
    }
  ]

  return {
    menuItems,
    isPending: false,
    isError: false
  }
}
