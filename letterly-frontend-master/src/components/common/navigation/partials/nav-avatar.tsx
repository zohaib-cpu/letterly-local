'use client'

import { ChevronDown } from 'lucide-react'
import Link from 'next/link'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem
} from 'components/ui/dropdown-menu'
import { Routes } from 'data/routes'
import { useScope } from '@/hooks/useScope'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { cn } from '@/utils/cn'
import { useUserProfile } from '@/services/query/useUserProfile'
import { useOrganization } from '@/hooks/useOrganization'
import { NavLogout } from '@/components/common/navigation/partials/nav-logout'

const profileRoutes = {
  STUDENT: Routes.STUDENT_PROFILE,
  COACH: Routes.COACH_PROFILE,
  ADMIN: Routes.ADMIN_PROFILE,
  PARENT: Routes.PARENT_PROFILE,
  LETTERLY_ADMINISTRATOR: Routes.LETTERLY_ADMINISTRATOR_PROFILE,
  SUPER_ADMIN: Routes.SUPER_ADMIN_PROFILE
} as const

const LETTERLY_ADMIN_TYPE = 'LETTERLY_ADMINISTRATOR'

export default function NavAvatar() {
  const { organization } = useOrganization()
  const { currentUserType } = useScope()
  const { data } = useUserProfile([])

  const getProfileRoute = () => {
    const route =
      profileRoutes[currentUserType as keyof typeof profileRoutes] || Routes.STUDENT_PROFILE

    if (currentUserType === LETTERLY_ADMIN_TYPE) {
      return `${route}`
    }

    return `/${organization}${route}`
  }

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger className="flex outline-none items-center rounded-full p-[3px] [&[data-state=open]>svg]:rotate-180">
        <Avatar
          className={cn(
            'h-8 w-8 text-xs bg-avatar border-solid border-2 border-white text-avatar-50 font-black'
          )}
        >
          <AvatarFallback>{data?.userInitials || ''}</AvatarFallback>
        </Avatar>
        <ChevronDown className="text-white h-5 w-5 transition-transform duration-300 ease-in-out" />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>
          <Link
            className="hover:text-gray-950 text-gray-600 text-sm w-full"
            href={getProfileRoute()}
          >
            Profile
          </Link>
        </DropdownMenuItem>
        <NavLogout currentUserType={currentUserType} />
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
