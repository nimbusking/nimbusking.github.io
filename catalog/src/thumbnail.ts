import type { ObjectDirective } from 'vue'

// Native lazy loading can still fetch several screens ahead on a long gallery.
// Keep the URL off the element until it is close, including inside a scrolled comparison.
const pending = new WeakMap<HTMLImageElement, string>()
let observer: IntersectionObserver | undefined

function forget(img: HTMLImageElement) {
  observer?.unobserve(img)
  pending.delete(img)
}

function schedule(img: HTMLImageElement, url: string) {
  if (typeof IntersectionObserver !== 'function') {
    img.src = url
    return
  }
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const target = entry.target as HTMLImageElement
        const src = pending.get(target)
        if (!entry.isIntersecting || !src || !target.isConnected) continue
        forget(target)
        target.src = src
      }
    },
    { rootMargin: '200px 0px' },
  )
  pending.set(img, url)
  observer.observe(img)
}

export const vThumbnail: ObjectDirective<HTMLImageElement, string> = {
  mounted(img, binding) {
    schedule(img, binding.value)
  },
  updated(img, { value, oldValue }) {
    if (value === oldValue) return
    forget(img)
    img.removeAttribute('src')
    schedule(img, value)
  },
  beforeUnmount: forget,
}
