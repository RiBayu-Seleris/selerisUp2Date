import { Children, Component, Fragment, createElement, isValidElement, useLayoutEffect, useRef, useState } from 'react'
import type { ComponentPropsWithRef, JSX, ReactElement, RefObject } from 'react'
import { flushSync } from 'react-dom'
import {
  TransitionChild,
  clearTransitions,
  createTransitionItem,
  finishMove,
  forceReflow,
  hasCSSTransform,
  isSameTransitionChild,
  resolveClassName,
  resolveTransitionClasses,
  runEnter,
  runLeave,
  runMove,
} from './transitionClasses'
import type {
  TransitionChildElement,
  TransitionClassProps,
  TransitionElement,
  TransitionItem,
} from './transitionClasses'

type GroupTag = keyof JSX.IntrinsicElements
type GroupChildren = TransitionChildElement | false | null | undefined | readonly GroupChildren[]

export type TransitionGroupProps<Tag extends GroupTag = 'div'> = TransitionClassProps & {
  tag?: Tag
  children?: GroupChildren
} & Omit<ComponentPropsWithRef<Tag>, keyof TransitionClassProps | 'tag' | 'children'>

interface GroupItem extends TransitionItem {
  leaving: boolean
}

interface GroupState {
  children: GroupChildren
  tag: GroupTag | undefined
  items: GroupItem[]
  nextId: number
}

interface ItemIndex {
  item: GroupItem
  position: number
}

function getStationaryItems(previous: GroupItem[], next: GroupItem[]): Set<GroupItem> {
  const previousPositions = new Map(previous.map((item, index) => [item, index]))
  const tails: ItemIndex[] = []
  const predecessors = new Map<GroupItem, GroupItem>()
  for (const item of next) {
    const position = previousPositions.get(item)
    if (position === undefined) continue
    let start = 0
    let end = tails.length
    while (start < end) {
      const middle = (start + end) >>> 1
      if (tails[middle].position < position) start = middle + 1
      else end = middle
    }
    if (start > 0) predecessors.set(item, tails[start - 1].item)
    tails[start] = { item, position }
  }

  const stationary = new Set<GroupItem>()
  let item = tails.at(-1)?.item
  while (item) {
    stationary.add(item)
    item = predecessors.get(item)
  }
  return stationary
}

function reconcile(state: GroupState, children: GroupChildren, tag: GroupTag | undefined): GroupState {
  const previous = state.tag === tag ? state.items : []
  const previousActive = new Map(previous.filter((item) => !item.leaving).map((item) => [item.child.key, item]))
  const nextChildren = Children.toArray(children).filter(isValidElement<TransitionChildElement['props']>)
  let nextId = state.nextId
  const next = nextChildren.map((child): GroupItem => {
    const matching = previousActive.get(child.key)
    if (matching && isSameTransitionChild(matching.child, child)) return { ...matching, child }
    return { ...createTransitionItem(nextId++, child), leaving: false }
  })
  const nextById = new Map(next.map((item) => [item.id, item]))
  const nextByKey = new Map(next.map((item) => [item.child.key, item.child]))
  const items = previous.flatMap((item) => {
    const matching = nextById.get(item.id)
    if (matching) return [matching]
    const replacement = nextByKey.get(item.child.key)
    if (replacement && isSameTransitionChild(item.child, replacement)) return []
    return [{ ...item, leaving: true }]
  })

  const stationary = getStationaryItems(items, next)
  let anchor: GroupItem | undefined
  for (const item of next.toReversed()) {
    if (!stationary.has(item)) {
      const oldPosition = items.indexOf(item)
      if (oldPosition !== -1) items.splice(oldPosition, 1)
      items.splice(anchor ? items.indexOf(anchor) : items.length, 0, item)
    }
    anchor = item
  }
  return { children, tag, items, nextId }
}

interface Position {
  element: TransitionElement
  left: number
  top: number
}

function recordPosition(element: TransitionElement): Position {
  const offsets = element as Partial<Pick<HTMLElement, 'offsetLeft' | 'offsetTop'>>
  return { element, left: offsets.offsetLeft ?? Number.NaN, top: offsets.offsetTop ?? Number.NaN }
}

interface PositionSnapshotProps {
  items: GroupItem[]
  tag: GroupTag | undefined
  revision: object
  result: RefObject<Position[]>
  children: ReactElement
}

class PositionSnapshot extends Component<PositionSnapshotProps, object, Position[]> {
  getSnapshotBeforeUpdate(previous: PositionSnapshotProps): Position[] {
    if (previous.revision === this.props.revision || previous.tag !== this.props.tag) return []
    return previous.items.flatMap((item) => {
      const element = item.elementRef.current
      return !item.leaving && element ? [recordPosition(element)] : []
    })
  }

  componentDidUpdate(_previousProps: PositionSnapshotProps, _previousState: object, snapshot: Position[]): void {
    this.props.result.current = snapshot
  }

  render() {
    return this.props.children
  }
}

function moveChildren(previousPositions: Position[], moveClass: string): void {
  const firstElement = previousPositions[0]?.element
  const root = firstElement?.parentElement
  if (!root || !hasCSSTransform(firstElement, root, moveClass)) return

  for (const { element } of previousPositions) finishMove(element)
  const nextPositions = previousPositions.map(({ element }) => recordPosition(element))
  const moved = nextPositions.filter(({ element, left, top }, index) => {
    const dx = previousPositions[index].left - left
    const dy = previousPositions[index].top - top
    if (!dx && !dy) return false
    element.style.transform = element.style.webkitTransform = `translate(${dx}px,${dy}px)`
    element.style.transitionDuration = '0s'
    return true
  })
  forceReflow(root)
  for (const { element } of moved) runMove(element, moveClass)
}

interface GroupRun {
  element: TransitionElement
  leaving: boolean
}

export default function TransitionGroup<Tag extends GroupTag = 'div'>(props: TransitionGroupProps<Tag>) {
  const {
    children,
    tag,
    name,
    classes,
    enterFromClass: _enterFromClass,
    enterActiveClass: _enterActiveClass,
    enterToClass: _enterToClass,
    leaveFromClass: _leaveFromClass,
    leaveActiveClass: _leaveActiveClass,
    leaveToClass: _leaveToClass,
    ...attributes
  } = props
  const [state, setState] = useState(() => reconcile({ children, tag, items: [], nextId: 0 }, children, tag))
  if (state.children !== children || state.tag !== tag) setState(reconcile(state, children, tag))

  const positions = useRef<Position[]>([])
  const committed = useRef<Map<number, GroupRun> | null>(null)

  useLayoutEffect(
    () => () => {
      for (const { element } of committed.current?.values() ?? []) clearTransitions(element)
      committed.current = null
      positions.current = []
    },
    [],
  )

  useLayoutEffect(() => {
    const previous = committed.current
    const next = new Map<number, GroupRun>()
    const missing = new Set<number>()
    for (const item of state.items) {
      const element = item.elementRef.current
      if (element) next.set(item.id, { element, leaving: item.leaving })
      else if (item.leaving) missing.add(item.id)
    }
    committed.current = next
    if (!previous) return

    for (const [id, run] of previous) {
      if (next.get(id)?.element !== run.element) clearTransitions(run.element)
    }
    const phases = resolveTransitionClasses(props)
    for (const [id, { element, leaving }] of next) {
      if (leaving && !previous.get(id)?.leaving) {
        runLeave(element, phases.leave, () =>
          flushSync(() => {
            setState((current) => ({ ...current, items: current.items.filter((item) => item.id !== id) }))
          }),
        )
      }
    }
    for (const [id, { element, leaving }] of next) {
      if (!leaving && previous.get(id)?.element !== element) runEnter(element, phases.enter)
    }
    moveChildren(positions.current, resolveClassName(`${name || 'v'}-move`, classes))
    positions.current = []
    if (missing.size) {
      queueMicrotask(() => {
        if (committed.current === next) {
          setState((current) => ({ ...current, items: current.items.filter((item) => !missing.has(item.id)) }))
        }
      })
    }
  }, [props, state, name, classes])

  const elements = state.items.map((item) => <TransitionChild key={item.id} item={item} />)
  return (
    <PositionSnapshot items={state.items} tag={tag} revision={props} result={positions}>
      {tag ? createElement(tag, attributes, elements) : <Fragment>{elements}</Fragment>}
    </PositionSnapshot>
  )
}
