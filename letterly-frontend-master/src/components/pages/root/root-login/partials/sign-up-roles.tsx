'use client'

import React from 'react'
import { UserCog, Users } from 'lucide-react'
import Link from 'next/link'
import { cn } from '../../../../../utils/cn'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { Routes } from '../../../../../data/routes'

interface RoleOption {
  id: string
  label: string
  icon: React.ReactNode
  href: string
  isEnabled?: boolean
}

export const SignUpRoles: React.FC = () => {
  const { organization } = useOrganization()

  const roles: RoleOption[] = [
    {
      id: 'student',
      label: 'Student',
      icon: <UserCog className="w-5 h-5" />,
      href: `/${organization}${Routes.SIGN_UP_STUDENT}`,
      isEnabled: true
    },
    {
      id: 'coach',
      label: 'Coach',
      icon: <UserCog className="w-5 h-5" />,
      href: `/${organization}${Routes.SIGN_UP_COACH}`,
      isEnabled: true
    },
    {
      id: 'parent',
      label: 'Parent',
      icon: <Users className="w-5 h-5" />,
      href: `/${organization}${Routes.SIGN_UP_PARENT}`,
      isEnabled: true
    },
    {
      id: 'admin',
      label: 'Admin',
      icon: <Users className="w-5 h-5" />,
      href: `/${organization}${Routes.SIGN_UP_ADMIN}`,
      isEnabled: true
    }
  ]

  return (
    <div className="space-y-6 mt-5">
      <div className="space-y-3">
        {roles.map((role) => (
          <Link
            key={role.id}
            href={role.isEnabled ? role.href : '#'}
            className={cn(
              'block transition-opacity',
              !role.isEnabled && 'pointer-events-none opacity-50'
            )}
          >
            <div className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:border-primary transition-colors">
              {role.icon}
              <span className="font-medium">{role.label}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
