import { cloneElement, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, HTMLAttributes } from 'react'
import { flushSync } from 'react-dom'
import { classNames } from '@/utils/classNames'
import {
  TransitionChild,
  clearTransitions,
  createTransitionItem,
  isSameTransitionChild,
  resolveTransitionClasses,
  runEnter,
  runLeave,
} from './transitionClasses'
import type {
  TransitionChildElement,
  TransitionClassProps,
  TransitionElement,
  TransitionItem,
} from './transitionClasses'

export interface TransitionProps extends TransitionClassProps, Omit<HTMLAttributes<TransitionElement>, 'children'> {
  children?: TransitionChildElement | false | null
  mode?: 'out-in' | 'in-out'
  show?: boolean
  appear?: boolean
}

interface LeavingItem extends TransitionItem {
  waitForEnter: number | null
}

interface TransitionState {
  props: TransitionProps
  active: TransitionItem | null
  leaving: LeavingItem[]
  blockedBy: number | null
  nextId: number
}

function getChild({
  children,
  className,
  style,
  mode: _mode,
  show: _show,
  appear: _appear,
  name: _name,
  classes: _classes,
  enterFromClass: _enterFromClass,
  enterActiveClass: _enterActiveClass,
  enterToClass: _enterToClass,
  leaveFromClass: _leaveFromClass,
  leaveActiveClass: _leaveActiveClass,
  leaveToClass: _leaveToClass,
  ...attributes
}: TransitionProps): TransitionChildElement | null {
  if (!children) return null
  return cloneElement(children, {
    ...attributes,
    ...(className === undefined ? {} : { className: classNames(children.props.className, className) }),
    ...(style === undefined ? {} : { style: { ...children.props.style, ...style } }),
  })
}

function reconcile(state: TransitionState, props: TransitionProps): TransitionState {
  if (state.blockedBy !== null) return { ...state, props }
  const child = getChild(props)
  if (state.active && child && isSameTransitionChild(state.active.child, child)) {
    return { ...state, props, active: { ...state.active, child } }
  }

  let leaving = state.leaving
  if (state.active) {
    const waitForEnter = child && props.mode === 'in-out' ? state.nextId : null
    leaving = [...leaving, { ...state.active, waitForEnter }]
    if (child && props.mode === 'out-in') {
      return { ...state, props, leaving, active: null, blockedBy: state.active.id }
    }
  }

  if (!child) return { ...state, props, leaving, active: null }
  return {
    props,
    active: createTransitionItem(state.nextId, child),
    leaving: leaving.filter((item) => !isSameTransitionChild(item.child, child)),
    blockedBy: null,
    nextId: state.nextId + 1,
  }
}

function removeLeaving(state: TransitionState, id: number): TransitionState {
  if (!state.leaving.some((item) => item.id === id)) return state
  const next = { ...state, leaving: state.leaving.filter((item) => item.id !== id) }
  return state.blockedBy === id ? reconcile({ ...next, blockedBy: null }, state.props) : next
}

interface Visibility {
  element: TransitionElement
  inlineDisplay: string
  originalDisplay: string
  authoredDisplay: CSSProperties['display']
  show: boolean
  hidden: boolean
}

function setDisplay(visibility: Visibility, show: boolean): void {
  visibility.element.style.display = show ? visibility.originalDisplay : 'none'
  visibility.hidden = !show
}

function updateVisibility(
  element: TransitionElement,
  previous: Visibility | null,
  show: boolean,
  authoredDisplay: CSSProperties['display'],
  classes: ReturnType<typeof resolveTransitionClasses>,
  animateMount: boolean,
  onEnterDone: () => void,
): Visibility {
  if (previous?.element !== element) {
    const inlineDisplay = element.style.display
    const originalDisplay = inlineDisplay === 'none' ? '' : inlineDisplay
    const visibility = { element, inlineDisplay, originalDisplay, authoredDisplay, show, hidden: false }
    if (show && animateMount) runEnter(element, classes.enter, onEnterDone)
    if (!show) {
      setDisplay(visibility, false)
      onEnterDone()
    }
    return visibility
  }

  if (previous.authoredDisplay !== authoredDisplay) {
    previous.authoredDisplay = authoredDisplay
    previous.inlineDisplay = previous.originalDisplay = element.style.display
    if (previous.hidden) setDisplay(previous, false)
  }
  if (previous.show !== show) {
    previous.show = show
    if (show) runEnter(element, classes.enter, onEnterDone, () => setDisplay(previous, true))
    else runLeave(element, classes.leave, () => setDisplay(previous, false))
  }
  return previous
}

interface LeavingRun {
  element: TransitionElement
  waitForEnter: number | null
  start: () => void
}

export default function Transition(props: TransitionProps) {
  const [state, setState] = useState(() =>
    reconcile(
      {
        props,
        active: null,
        leaving: [],
        blockedBy: null,
        nextId: 0,
      },
      props,
    ),
  )
  if (state.props !== props) setState(reconcile(state, props))

  const mounted = useRef(false)
  const activeElement = useRef<TransitionElement | null>(null)
  const visibility = useRef<Visibility | null>(null)
  const leavingRuns = useRef(new Map<number, LeavingRun>())

  useLayoutEffect(() => {
    const runs = leavingRuns.current
    return () => {
      if (activeElement.current) clearTransitions(activeElement.current)
      if (visibility.current) visibility.current.element.style.display = visibility.current.inlineDisplay
      for (const { element } of runs.values()) clearTransitions(element)
      runs.clear()
      activeElement.current = null
      visibility.current = null
      mounted.current = false
    }
  }, [])

  useLayoutEffect(() => {
    const classes = resolveTransitionClasses(props)
    const nodes = new Map(state.leaving.map((item) => [item.id, item.elementRef.current]))
    const runs = leavingRuns.current
    const stoppedIds: number[] = []
    for (const [id, run] of runs) {
      if (nodes.get(id) !== run.element) {
        clearTransitions(run.element)
        runs.delete(id)
        stoppedIds.push(id)
      }
    }

    function releaseLeaves(enterId: number): void {
      for (const run of runs.values()) {
        if (run.waitForEnter === enterId) run.start()
      }
    }

    for (const item of state.leaving) {
      if (runs.has(item.id)) continue
      const element = item.elementRef.current
      if (!element) {
        queueMicrotask(() => {
          if (mounted.current && !item.elementRef.current) setState((current) => removeLeaving(current, item.id))
        })
        stoppedIds.push(item.id)
        continue
      }
      const run: LeavingRun = {
        element,
        waitForEnter: item.waitForEnter,
        start() {
          run.waitForEnter = null
          runLeave(element, classes.leave, () => {
            flushSync(() => setState((current) => removeLeaving(current, item.id)))
          })
        },
      }
      runs.set(item.id, run)
      if (item.waitForEnter === null) run.start()
    }
    for (const id of stoppedIds) releaseLeaves(id)

    const active = state.active
    const element = active?.elementRef.current ?? null
    const previousElement = activeElement.current
    const animateMount = (mounted.current || props.appear === true) && element !== previousElement
    if (previousElement && element !== previousElement && !Array.from(nodes.values()).includes(previousElement)) {
      clearTransitions(previousElement)
    }
    if (active && element) {
      const onEnterDone = () => releaseLeaves(active.id)
      const authoredDisplay = active.child.props.style?.display
      if (props.show === undefined) {
        const previousVisibility = visibility.current
        if (previousVisibility?.element === element) {
          clearTransitions(element)
          if (previousVisibility.authoredDisplay === authoredDisplay) {
            previousVisibility.element.style.display = previousVisibility.inlineDisplay
          }
          onEnterDone()
        }
        visibility.current = null
        if (animateMount) runEnter(element, classes.enter, onEnterDone)
      } else {
        visibility.current = updateVisibility(
          element,
          visibility.current,
          props.show,
          authoredDisplay,
          classes,
          animateMount,
          onEnterDone,
        )
      }
    } else {
      visibility.current = null
      if (active) releaseLeaves(active.id)
    }
    activeElement.current = element
    mounted.current = true
  }, [props, state])

  const items = state.active ? [...state.leaving, state.active] : state.leaving
  return items.map((item) => <TransitionChild key={item.id} item={item} />)
}
