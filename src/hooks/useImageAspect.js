import { useMemo } from 'react'

export const useImageAspect = (filename) => {
  const strippedAspect = useMemo(() => {
    if (!filename?.length) return

    return filename.split('/')[5]
  }, [filename])
  const width = useMemo(
    () => parseInt(strippedAspect?.split('x')[0] || 0),
    [strippedAspect],
  )
  const height = useMemo(
    () => parseInt(strippedAspect?.split('x')[1] || 0),
    [strippedAspect],
  )
  const ratio = useMemo(() => height / width, [width, height])

  return {
    width,
    height,
    ratio,
  }
}