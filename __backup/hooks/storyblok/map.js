
const components = {

}

export const mapBloks = (bloks) => {
  if (!bloks?.length) return

  return bloks
    .map((blok) => {
      const mappedComponent = components[blok.component]
      return {
        Component: mappedComponent,
        blok,
      }
    })
    .filter((item) => item.Component)
}

export function MapComponents({ bloks, className, ...props }) {
  const mapped = mapBloks(bloks)

  if (!mapped?.length) return

  return (
    <>
      {mapped.map(({ Component, blok }, i) => (
        <Component
          className={className}
          blok={blok}
          key={blok._uid}
          index={i}
          {...props}
        />
      ))}
    </>
  )
}
