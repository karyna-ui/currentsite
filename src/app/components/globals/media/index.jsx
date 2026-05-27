'use client'

import { storyblokEditable } from '@storyblok/js'
import cn from 'clsx'
import { useImageAspect } from '@/hooks/useImageAspect'
import { useMemo } from 'react'
import { Image } from '../image'
import './style.scss'

export function Media({
  blok,
  className,
  fit,
  naturalAspect = false,
  mobileSize = '100vw',
  desktopSize = '100vw',
}) {
  if (!fit) fit = 'cover'

  const imgSrc = useMemo(() => blok?.image?.filename, [blok])
  const imgAlt = useMemo(() => blok?.image?.alt, [blok])
  const videoSrc = useMemo(() => blok?.video?.filename, [blok])

  const { ratio } = useImageAspect(imgSrc)

  return (
    <div
      className={cn(
        "media",
        `fit-${fit}`,
        className,
      )}
      style={{ paddingBottom: naturalAspect ? ratio * 100 + '%' : 0 }}
      {...storyblokEditable(blok)}
    >
      <Image
        src={imgSrc}
        alt={imgAlt}
        mobileSize={mobileSize}
        desktopSize={desktopSize}
      />

      {videoSrc && (
        <video src={videoSrc} muted autoPlay playsInline loop preload="auto" controls />
      )}
    </div>
  )
}
