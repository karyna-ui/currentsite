"use client"
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { useLoader } from '@/hooks/useLoader'
import s from './privacy.module.scss'

export default function MdxLayout({ children }) {
  const { stopLoading } = useLoader()
  const pathname = usePathname()
  
  useEffect(() => {
    stopLoading()
  }, [pathname])

  return (
    <main>
      <div className={s.privacyPage}>{children}</div>
    </main>
  )
}
