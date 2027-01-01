import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

type ScrollToArguments = [options?: ScrollToOptions] | [horizontal: number, vertical: number]
type ScrollTo = (...args: ScrollToArguments) => void

let lenis: Lenis | null = null

let scrollToAsli: ScrollTo | null = null
let scrollIntoViewAsli: Element['scrollIntoView'] | null = null

type SmoothScrollListener = () => void

const smoothScrollListeners = new Set<SmoothScrollListener>()

function notifySmoothScrollListeners(): void {
  smoothScrollListeners.forEach((listener) => listener())
}

const lengkungGerak = (t: number): number => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

const hitungDurasi = (jarak: number): number => Math.min(1.4, Math.max(0.6, 0.45 + Math.sqrt(Math.abs(jarak)) / 90))

function belokkanPerintahGulir(): void {
  scrollToAsli = window.scrollTo.bind(window) as ScrollTo
  scrollIntoViewAsli = Element.prototype.scrollIntoView

  window.scrollTo = function (...argumen: ScrollToArguments): void {
    const opsi = argumen[0]
    const mintaHalus = argumen.length === 1 && typeof opsi === 'object' && opsi !== null && opsi.behavior === 'smooth'

    if (!lenis || !mintaHalus) {
      return scrollToAsli!(...argumen)
    }
    const tujuan = opsi.top ?? 0
    lenis.scrollTo(tujuan, {
      duration: hitungDurasi(tujuan - window.scrollY),
      easing: lengkungGerak,
    })
  }

  Element.prototype.scrollIntoView = function (this: Element, ...argumen: Parameters<Element['scrollIntoView']>): void {
    const opsi = argumen[0]

    const mintaHalus = typeof opsi === 'object' && opsi !== null && opsi.behavior === 'smooth'

    if (!lenis || !mintaHalus) {
      return scrollIntoViewAsli!.apply(this, argumen)
    }

    const jarak = this.getBoundingClientRect().top
    lenis.scrollTo(this as HTMLElement, {
      duration: hitungDurasi(jarak),
      easing: lengkungGerak,
    })
  }
}

export function pasangSmoothScroll(): Lenis {
  if (lenis) return lenis

  lenis = new Lenis({
    lerp: 0.14,
    allowNestedScroll: true,
    anchors: true,
    autoRaf: true,
  })
  lenis.on('scroll', notifySmoothScrollListeners)

  belokkanPerintahGulir()
  return lenis
}

export function subscribeToSmoothScroll(listener: SmoothScrollListener): () => void {
  smoothScrollListeners.add(listener)
  return () => {
    smoothScrollListeners.delete(listener)
  }
}

export function gulirCepatKe(posisi: number): void {
  if (!lenis) {
    window.scrollTo({ top: posisi, behavior: 'smooth' })
    return
  }
  lenis.scrollTo(posisi, {
    duration: 0.45,
    easing: (t) => 1 - Math.pow(1 - t, 3),
  })
}

export function hentikanSmoothScroll(): void {
  lenis?.stop()
}

export function jalankanSmoothScroll(): void {
  if (!lenis) return
  lenis.start()
  lenis.resize()
}

export function copotSmoothScroll(): void {
  if (scrollToAsli) window.scrollTo = scrollToAsli
  if (scrollIntoViewAsli) Element.prototype.scrollIntoView = scrollIntoViewAsli
  lenis?.destroy()
  lenis = null
}
