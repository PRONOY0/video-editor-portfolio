import Lenis from '@studio-freight/lenis'

export const scrollTo = (
  lenis: Lenis,
  target: string | HTMLElement
) => {
  lenis.scrollTo(target, {
    offset: 0,
    duration: 1.2,
    easing: (t) =>
      Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  })
}
