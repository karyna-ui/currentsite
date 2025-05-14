import Image from 'next/image'
import React from 'react'

interface StoryblokMediaProps {
  blok: {
    image?: {
      filename: string
      alt?: string
    }
    video?: {
      filename: string
    }
  }
}

const StoryblokMedia: React.FC<StoryblokMediaProps> = ({ blok }) => {
  const hasVideo = !!blok?.video?.filename
  const hasImage = !!blok?.image?.filename

  if (hasVideo) {
    return (
      <video
        autoPlay
        muted
        playsInline
        loop
        poster={hasImage ? blok?.image?.filename : undefined}
        style={{ maxWidth: '100%', height: 'auto' }}
      >
        <source src={blok?.video?.filename} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    )
  }

  if (hasImage) {
    return (
      <Image
        src={blok?.image?.filename || ''}
        alt={blok?.image?.alt || ''}
        width={800}
        height={600}
        style={{ width: '100%', height: 'auto' }}
      />
    )
  }

  return null
}

export default StoryblokMedia