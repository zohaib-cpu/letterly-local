import React, { PropsWithChildren } from 'react'

import { Button } from '@/components/ui/button'
import { cn } from 'utils/cn'
import { EllipseDecoration } from '../decoration'
import Image from 'next/image'

interface BannerProps {
  title?: string
  description?: string
  className?: string
  actionButtonText?: string
  onActionButtonClick?: () => void
  renderProfileInfo?: React.ReactNode
  imageUrl?: string
  fullWidth?: boolean // New prop to control full-width behavior
  bottomContent?: React.ReactNode // Content to display below the title
}

const Banner: React.FC<PropsWithChildren<BannerProps>> = ({
  title,
  description,
  className,
  actionButtonText,
  onActionButtonClick,
  renderProfileInfo,
  children,
  imageUrl,
  fullWidth = false,
  bottomContent
}) => {
  if (fullWidth) {
    return (
      <div
        className={cn('relative mb-8 overflow-hidden', {
          'h-[176px]': !bottomContent,
          'min-h-[176px]': bottomContent
        })}
      >
        <div
          className={cn('w-full rounded-lg relative', {
            'mb-20': renderProfileInfo,
            'overflow-hidden': !renderProfileInfo,
            'bg-gradient-main': !imageUrl,
            'min-h-[176px]': bottomContent,
            'h-[176px]': !bottomContent
          })}
        >
          {imageUrl && (
            <Image
              src={imageUrl}
              alt={title ?? ''}
              fill
              className={cn('object-cover w-full h-full -z-10 rounded-lg')}
            />
          )}
          {!imageUrl && (
            <>
              <EllipseDecoration size="large" className="-top-full -right-[4%]" />
              <EllipseDecoration size="large" className="-left-[5%] -bottom-full" />
              <EllipseDecoration size="large" className="-left-[2%] -bottom-[50%]" />
            </>
          )}
          <div className={cn('w-full h-full relative', className)}>
            <div
              className={cn(
                'w-full',
                'justify-start min-h-[176px]',
                'p-8 flex',
                bottomContent
                  ? 'flex-col gap-4'
                  : children
                    ? 'justify-between gap-2 flex-wrap'
                    : 'flex-col'
              )}
            >
              <div className="flex flex-col justify-start">
                {title && <h1 className="text-white mb-2 text-left break-words">{title}</h1>}
                {description && (
                  <p className="text-sm text-white text-left break-words">{description}</p>
                )}
              </div>
              {bottomContent && <div className="flex flex-col gap-2">{bottomContent}</div>}
              {!bottomContent && children}
            </div>
          </div>
          {actionButtonText && (
            <div className="flex justify-end mt-5 h-8 px-8">
              <Button className="m-0" onClick={onActionButtonClick}>
                {actionButtonText}
              </Button>
            </div>
          )}
          {renderProfileInfo && <>{renderProfileInfo}</>}
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn('relative rounded-xl', {
        'mb-20': renderProfileInfo,
        'overflow-hidden': !renderProfileInfo,
        'bg-gradient-main': !imageUrl
      })}
    >
      {imageUrl && (
        <Image
          src={imageUrl}
          alt={title ?? ''}
          fill
          className={cn('object-cover w-full h-full -z-10')}
        />
      )}
      {!imageUrl && (
        <>
          <EllipseDecoration size="large" className="-top-full -right-[4%]" />
          <EllipseDecoration size="large" className="-left-[5%] -bottom-full" />
          <EllipseDecoration size="large" className="-left-[2%] -bottom-[50%]" />
        </>
      )}
      <div className={cn('w-full h-full', className)}>
        <div
          className={cn(
            'justify-center w-full rounded-lg min-h-[176px]',
            'p-8 flex',
            children ? 'justify-between gap-2 flex-wrap' : 'flex-col'
          )}
        >
          <div className="flex flex-col justify-center">
            {title && <h1 className="text-white mb-2">{title}</h1>}
            {description && <p className="text-sm text-white">{description}</p>}
          </div>
          {children}
        </div>
      </div>
      {actionButtonText && (
        <div className="flex justify-end mt-5 h-8">
          <Button className="m-0" onClick={onActionButtonClick}>
            {actionButtonText}
          </Button>
        </div>
      )}
      {renderProfileInfo && <>{renderProfileInfo}</>}
    </div>
  )
}

export default Banner
