import { createStore, useStoreValue } from '@/stores/createStore'

const SCROLLED_THRESHOLD_PX = 10

export const scrollStore = createStore({ isScrolled: false })

export function updateScroll(): void {
  const isScrolled = window.scrollY > SCROLLED_THRESHOLD_PX
  if (scrollStore.getState().isScrolled !== isScrolled) scrollStore.setState({ isScrolled })
}

export function useScrollStore() {
  const isScrolled = useStoreValue(scrollStore, (state) => state.isScrolled)
  return { isScrolled, updateScroll }
}
