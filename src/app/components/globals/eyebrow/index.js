'use client'

import cn from 'clsx'
import { useEffect, useState } from 'react'
import s from './eyebrow.module.scss'

export function Eyebrow({ active, children, className }) {
  const [isSafari, setIsSafari] = useState(false)
  const [isIOS, setIsIOS] = useState(false)

  useEffect(() => {
    setIsSafari(
      navigator.vendor?.includes('Apple') &&
        navigator.userAgent?.indexOf('CriOS') == -1 &&
        navigator.userAgent?.indexOf('FxiOS') == -1,
    )
    setIsIOS(
      /iPad|iPhone|iPod/.test(navigator?.platform) ||
        (navigator?.platform === 'MacIntel' && navigator?.maxTouchPoints > 1),
    )
  }, [])

  return (
    <h6
      className={cn(
        s.eyebrow,
        active && s.active,
        (isSafari || isIOS) && s.safari,
        className,
        'label-s',
      )}
    >
      <div className={s.background} />
      <span>{children}</span>
    </h6>
  )
}
