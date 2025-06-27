import NextImage from 'next/image'
import { forwardRef } from 'react'

export const Image = forwardRef(function Image(
  {
    className,
    loading = 'eager',
    objectFit = 'cover',
    alt = '',
    mobileSize = '100vw',
    desktopSize = '100vw',
    sizes = `(max-width: 800px) ${mobileSize}, ${desktopSize}`,
    ...props
  },
  ref,
) {
  return (
    <NextImage
      ref={ref}
      fill
      loading={loading}
      alt={alt}
      style={{
        objectFit,
      }}
      className={className}
      sizes={sizes}
      {...props}
    />
  )
})
