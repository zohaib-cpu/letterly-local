import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import Image, { StaticImageData } from 'next/image'
import Link, { LinkProps } from 'next/link'
import CoachImg from 'public/coach.webp'
import { cn } from '@/utils/cn'
import { documentUrlwithApi } from '@/utils/document-url-with-api'

type InformationCardProps = {
  title: string
  description: string
  href: LinkProps['href']
  isExternalLink?: boolean
  imageSrc?: string | StaticImageData
  className?: string
  disabled?: boolean
  profilePicture?: string | null
  initials?: string
}

export default function InformationCard(props: InformationCardProps) {
  const {
    description,
    title,
    href,
    className,
    imageSrc,
    isExternalLink = false,
    disabled = false,
    profilePicture,
    initials
  } = props

  return (
    <div className={cn(disabled && 'cursor-not-allowed')}>
      <Link
        href={disabled ? '#' : href}
        className={cn(
          'flex flex-col items-center space-y-2 text-center',
          disabled && 'pointer-events-none opacity-50',
          disabled ? 'cursor-not-allowed' : 'cursor-pointer',
          href === '#' && 'pointer-events-none',
          className
        )}
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : undefined}
        {...(isExternalLink && { target: '_blank', rel: 'noopener noreferrer' })}
      >
        {(profilePicture || initials) && (
          <Avatar
            className={cn(
              'h-24 w-24 text-4xl bg-avatar border-solid border-4 border-white text-avatar-50 font-black',
              {
                'bg-white': profilePicture
              }
            )}
          >
            {profilePicture ? (
              <AvatarImage src={documentUrlwithApi(profilePicture)} alt={title} />
            ) : (
              <AvatarFallback>{initials}</AvatarFallback>
            )}
          </Avatar>
        )}
        {!profilePicture && !initials && (
          <Avatar
            className={cn(
              'h-24 w-24 text-4xl bg-avatar border-solid border-4 border-white text-avatar-50 font-black',
              disabled && 'grayscale'
            )}
          >
            {typeof imageSrc === 'string' ? (
              <AvatarImage src={imageSrc} alt={title} />
            ) : imageSrc ? (
              <Image src={imageSrc} alt={title} width={96} height={96} className="rounded-full" />
            ) : (
              <AvatarFallback>
                <Image src={CoachImg} alt={title} width={96} height={96} className="rounded-full" />
              </AvatarFallback>
            )}
          </Avatar>
        )}
        <h3 className="text-sm font-bold">{title}</h3>
        <p className="text-xs text-gray-950">{description}</p>
      </Link>
    </div>
  )
}
