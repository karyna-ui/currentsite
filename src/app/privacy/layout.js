import s from './privacy.module.scss'

export default function MdxLayout({ children }) {
  // Create any shared layout or styles here
  return (
    <main>
      <div className={s.privacyPage}>{children}</div>
    </main>
  )
}
