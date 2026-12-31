import { createStore, useStoreValue } from '@/stores/createStore'

export const pageLoadingStore = createStore({ pending: 0 })

export function startPageLoading(): void {
  pageLoadingStore.setState({ pending: pageLoadingStore.getState().pending + 1 })
}

export function finishPageLoading(): void {
  const { pending } = pageLoadingStore.getState()
  if (pending > 0) pageLoadingStore.setState({ pending: pending - 1 })
}

export function resetPageLoading(): void {
  pageLoadingStore.setState({ pending: 0 })
}

export function usePageLoadingStore() {
  const pending = useStoreValue(pageLoadingStore, (state) => state.pending)
  return { pending, start: startPageLoading, done: finishPageLoading, reset: resetPageLoading }
}
