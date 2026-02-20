import { STUDENT_MENU_LABELS } from 'data/labels'
import { LayoutGrid, PieChart, List, FileText } from 'lucide-react'
import { Params } from 'next/dist/shared/lib/router/utils/route-matcher'
import React, { useState } from 'react'

import { Routes } from 'data/routes'
import { URL_PARAMS } from '../../../../data/url-params'
import { slugify } from 'utils/slugify'

import { MenuDropdownElementProps, MenuItems } from '../types'
import { ViewLoadingDropdown } from '../../view-loading/view-loading-dropdown'
import { useStudentAssignmentsMenu } from '@/services/query/useStudentAssignmentsMenu'
import { useStudentClassesMenu } from '@/services/query/useStudentClassesMenu'

export function useParentChildMenu({ params }: { params: Params }): MenuItems {
  const { currentScope, organization, parentHeaders } = params

  const [shouldFetchClasses, setShouldFetchClasses] = useState(false)
  const [shouldFetchAssignments, setShouldFetchAssignments] = useState(false)

  const {
    data: classesData,
    isPending: isClassesQueryPending,
    isError: isClassesQueryError
  } = useStudentClassesMenu(
    [
      organization,
      {
        headers: parentHeaders
      }
    ],
    {
      enabled: shouldFetchClasses
    }
  )

  const {
    data: assignmentsData,
    isPending: isAssignmentsQueryPending,
    isError: isAssignmentsQueryError
  } = useStudentAssignmentsMenu(
    [
      organization,
      {
        headers: parentHeaders
      }
    ],
    {
      enabled: shouldFetchAssignments
    }
  )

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
          id: `${Routes.CURRENT_SCOPE_CLASSROOM}-${singleClass.id}`,
          label: singleClass.className,
          href: `${currentScope}${Routes.CURRENT_SCOPE_CLASSROOM}/${slugify(singleClass.className)}?${URL_PARAMS.CLASS_ID}=${singleClass.id}`
        }))
      : []

  const mappedAssignments: MenuDropdownElementProps[] =
    shouldFetchAssignments && assignmentsData?.rawData
      ? assignmentsData.rawData.map((singleAssignment) => {
          const params = new URLSearchParams({
            [URL_PARAMS.ASSIGNMENT_ID]: singleAssignment.id?.toString(),
            [URL_PARAMS.PAGE]: '1',
            [URL_PARAMS.SEARCH]: singleAssignment.assignmentName
          })

          return {
            id: `${Routes.CURRENT_SCOPE_ASSIGNMENTS}-${singleAssignment.id}`,
            label: singleAssignment.assignmentName,
            description: `${singleAssignment.round ? singleAssignment.round : 0}/${singleAssignment.maxRounds} Rounds`,
            href: `${currentScope}${Routes.CURRENT_SCOPE_ASSIGNMENTS}?${params}`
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
    id: Routes.CURRENT_SCOPE_CLASSROOM,
    label: STUDENT_MENU_LABELS.ALL_CLASSES,
    href: `${currentScope}${Routes.CURRENT_SCOPE_CLASSROOM}`
  }

  const allAssignmentsElement: MenuDropdownElementProps = {
    id: Routes.CURRENT_SCOPE_ASSIGNMENTS,
    label: STUDENT_MENU_LABELS.ASSIGNMENTS,
    href: `${currentScope}${Routes.CURRENT_SCOPE_ASSIGNMENTS}`
  }

  const classesDropdownFinal = [...classesDropdownElements, allClassesElement]
  const assignmentsDropdownFinal = [...assignmentsDropdownElements, allAssignmentsElement]

  return {
    menuItems: [
      {
        id: Routes.STUDENT_DASHBOARD,
        icon: React.createElement(LayoutGrid, { height: 12 }),
        label: STUDENT_MENU_LABELS.DASHBOARD,
        href: `${currentScope}`
      },
      {
        id: Routes.CURRENT_SCOPE_CLASSROOM,
        icon: React.createElement(List, { height: 12 }),
        label: STUDENT_MENU_LABELS.CLASSROOM,
        dropdownElement: classesDropdownFinal,
        metadata: {
          onInteraction: loadClassesData
        }
      },
      {
        id: Routes.CURRENT_SCOPE_ASSIGNMENTS,
        icon: React.createElement(FileText, { height: 12 }),
        label: STUDENT_MENU_LABELS.MY_ASSIGNMENTS,
        dropdownElement: assignmentsDropdownFinal,
        metadata: {
          onInteraction: loadAssignmentsData
        }
      },
      {
        id: Routes.CURRENT_SCOPE_INSIGHTS,
        icon: React.createElement(PieChart, { height: 12 }),
        label: STUDENT_MENU_LABELS.INSIGHTS,
        href: `${currentScope}${Routes.CURRENT_SCOPE_INSIGHTS}`
      }
    ],
    isPending: false,
    isError: false
  }
}
