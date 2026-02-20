import React from 'react'

export const UrlWidget: React.FC<{ popup: boolean }> = (props) => {
  const { popup } = props
  return (
    <referral-url-widget
      ucid="21k8QVItWBdxBqu21xQ8URr2wuA"
      popup={popup ? 'true' : 'false'}
    ></referral-url-widget>
  )
}
