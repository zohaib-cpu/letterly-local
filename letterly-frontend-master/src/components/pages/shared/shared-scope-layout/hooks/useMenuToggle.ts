import { useState } from 'react'

export function useMenuToggle() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen((prevState) => !prevState)
  }

  return { isMenuOpen, toggleMenu }
}
