'use client'

import { storyblokEditable } from '@storyblok/js'
import { useStoryblokContext } from '@/libs/storyblok/context'

export function Client() {
  const { story } = useStoryblokContext()

  const content = story?.content

  if (!content) return

  return (
    <div {...storyblokEditable(content)}>
      
    </div>
  )
}
