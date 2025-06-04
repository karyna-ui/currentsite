import s from './privacy.module.scss'

export default function MdxLayout({ children }) {
  return (
    <main>
      <div className={s.privacyPage}>{children}</div>
    </main>
  )
}
