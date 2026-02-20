import React from 'react'
import { Button } from '../../../../ui/button'

export const BtnBuyCourse: React.FC = () => {
  const hostname = window.location.hostname
  const isProduction = hostname.includes('letterly.io')

  const purchaseUrl = isProduction
    ? 'https://purchase.letterly.io/'
    : 'https://staging-purchase.letterly.io/'

  return (
    <Button>
      <a href={purchaseUrl} rel="noopener noreferrer">
        + Course
      </a>
    </Button>
  )
}
