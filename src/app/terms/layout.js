import s from './terms.module.scss'

export default function MdxLayout({ children }) {
  // Create any shared layout or styles here
  return (
    <main>
      <div className={s.termsPage}>{children}</div>
    </main>
  )
}
