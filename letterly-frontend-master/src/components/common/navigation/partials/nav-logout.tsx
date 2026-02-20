import React from 'react'
import { USER_TYPE } from '@/data/user-type'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { signOut } from 'next-auth/react'
import { useViralLoops } from '@/components/common/viral-loops/useViralLoops'

export const NavLogout: React.FC<{ currentUserType: USER_TYPE }> = (props) => {
  const { currentUserType } = props

  if (currentUserType === 'STUDENT' || currentUserType === 'PARENT') {
    return <ViralLoopsLogout />
  }

  return <Logout />
}

const Logout = () => {
  return (
    <DropdownMenuItem
      onClick={() => signOut()}
      className="m-auto text-sm text-gray-500 hover:text-gray-950 cursor-pointer"
    >
      Logout
    </DropdownMenuItem>
  )
}

const ViralLoopsLogout = () => {
  const { campaign } = useViralLoops()

  const handleLogout = async () => {
    await campaign?.logout()
    await signOut()
  }

  return (
    <DropdownMenuItem
      onClick={handleLogout}
      className="m-auto text-sm text-gray-500 hover:text-gray-950 cursor-pointer"
    >
      Logout
    </DropdownMenuItem>
  )
}
