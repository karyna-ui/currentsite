"use client"
import s from './terms.module.scss'
import { useLoader } from '@/hooks/useLoader'
import { useEffect } from 'react'

export default function MdxLayout({ children }) {
  const { stopLoading } = useLoader()

  useEffect(() => {
    stopLoading()
  }, [])

  return (
    <main>
      <div className={s.termsPage}>{children}</div>
    </main>
  )
}
