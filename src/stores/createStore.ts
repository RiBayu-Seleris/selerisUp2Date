import { useSyncExternalStore } from 'react'

export interface Store<State> {
  getState: () => State
  setState: (patch: Partial<State>) => void
  subscribe: (listener: () => void) => () => void
}

export function createStore<State extends object>(initialState: State): Store<State> {
  let state = initialState
  const listeners = new Set<() => void>()

  return {
    getState: () => state,
    setState: (patch) => {
      state = { ...state, ...patch }
      listeners.forEach((listener) => listener())
    },
    subscribe: (listener) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
  }
}

export function useStoreValue<State, Selected>(store: Store<State>, select: (state: State) => Selected): Selected {
  const readSelected = () => select(store.getState())
  return useSyncExternalStore(store.subscribe, readSelected, readSelected)
}
