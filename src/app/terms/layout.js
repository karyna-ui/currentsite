import s from './terms.module.scss'

export default function MdxLayout({ children }) {
  return (
    <main>
      <div className={s.termsPage}>{children}</div>
    </main>
  )
}
