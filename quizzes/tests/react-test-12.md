---
title: "React Test 12"
tech: React
minutes: 15
---

## Q1
topic: Rendering

What happens when a component throws a `Promise` during render while NOT wrapped in any `<Suspense>` boundary?

- [ ] React silently ignores the Promise and renders `null`
- [x] React logs an uncaught suspension error in development and bubbles up to the nearest `ErrorBoundary` or crashes the root
- [ ] React automatically wraps the root in a default `<Suspense fallback={null}>`
- [ ] The browser pauses JavaScript execution until the Promise resolves

> Suspending requires an ancestor `<Suspense>` boundary to catch the thrown thenable; without one, React cannot display a fallback and treats it as an unhandled error.

## Q2
topic: Hooks

Why is mutating a state object's nested property before calling `setState` a subtle bug even if you pass a shallow copy?

```tsx
const handleEdit = () => {
  user.profile.name = 'Ada';
  setUser({ ...user });
};
```

- [ ] Spread syntax `{ ...user }` freezes nested objects
- [x] It mutates `prevState.profile.name` in place, breaking `StrictMode` double-renders, memoized children receiving `user.profile`, and undo/history snapshots
- [ ] `setUser` ignores shallow copies when nested keys match
- [ ] TypeScript forbids mutating nested properties on state variables

> Shallow cloning `{ ...user }` shares the same `user.profile` reference with the previous render, so mutating `user.profile.name` corrupts the previous render's data and breaks `React.memo(Profile)` comparisons.

## Q3
topic: Concurrency

How does `useTransition` differ from `setTimeout(..., 0)` for keeping the UI responsive during heavy updates?

- [ ] `setTimeout` runs on a background Web Worker thread while `useTransition` runs on the main thread
- [x] `useTransition` yields to the browser between fiber units of work and can be interrupted by new input, whereas `setTimeout` still blocks the main thread once its render starts
- [ ] `setTimeout` automatically batches with React 19 Actions; `useTransition` does not
- [ ] `useTransition` skips running `useEffect` hooks

> Deferring with `setTimeout` only delays when a blocking synchronous render begins; concurrent transitions break rendering into interruptible chunks so urgent keystrokes take priority mid-render.

## Q4
topic: State

What happens when you pass a state updater function `setCount(c => c + 1)` three times in a single event handler?

- [ ] All three updaters receive the stale `count` from the current render closure
- [x] React queues all three updater functions and passes each one the return value of the previous updater in sequence
- [ ] Only the last updater runs; the first two are discarded
- [ ] React renders the component three separate times synchronously

> Updater functions `c => nextC` are placed in an update queue and evaluated sequentially during the next render (`0 -> 1 -> 2 -> 3`), producing a single batched render.

## Q5
topic: Performance

When using `useMemo`, why should you avoid returning a brand-new object if its values haven't semantically changed?

```tsx
const bounds = useMemo(
  () => ({ min: Math.min(...nums), max: Math.max(...nums) }),
  [nums]
);
```

- [ ] `useMemo` throws if the dependency array contains an array
- [x] If `nums` gets a new array reference with identical numbers, `useMemo` recomputes and returns a new `{ min, max }` object, invalidating downstream `memo` children
- [ ] `Math.min` cannot be called inside `useMemo`
- [ ] `useMemo` caches values globally across all component instances

> `useMemo` only checks dependency references (`Object.is(prevNums, nextNums)`); if `nums` changes reference frequently with identical values, deriving primitives (`min`, `max`) or passing primitive props avoids downstream re-renders.

## Q6
topic: Refs

What is the proper way to merge two refs (e.g., an internal ref and a forwarded/prop `ref`) onto a single DOM node?

- [ ] Pass an array `ref={[internalRef, forwardedRef]}` directly to `<input>`
- [x] Pass a callback ref `ref={(node) => { internalRef.current = node; assignRef(forwardedRef, node); }}`
- [ ] Call `useRef(forwardedRef)` inside the component
- [ ] Spread `{...forwardedRef}` onto the DOM element

> Native DOM elements accept a single `ref` prop, so a callback ref (or a `useMergedRefs` helper) is used to synchronize both ref objects and callback refs on mount/unmount.

## Q7
topic: Reconciliation

What happens if you conditionally render a component using `isVisible && <Modal />` vs. keeping `<Modal open={isVisible} />` mounted?

- [ ] Both preserve `Modal`'s internal state when `isVisible` toggles to `false`
- [x] `isVisible && <Modal />` unmounts `Modal` and destroys its state/DOM when `false`, whereas `<Modal open={isVisible} />` preserves its state across toggles
- [ ] `<Modal open={false} />` automatically unmounts its children
- [ ] `isVisible && <Modal />` keeps `Modal` hidden in the DOM with `display: none`

> Conditional rendering (`&&` or ternary) removes the element from the virtual tree and unmounts it, while passing an `open` prop keeps the fiber mounted unless explicitly hidden.

## Q8
topic: Events

Why does `e.currentTarget` sometimes equal `null` if accessed asynchronously inside a `setTimeout` in React 16 vs. React 17+?

- [ ] React 17+ freezes `SyntheticEvent` objects permanently
- [x] React 16 pooled and nullified `SyntheticEvent` properties after the handler finished; React 17+ removed event pooling so `e.currentTarget` (Wait: `currentTarget` is still cleared after dispatch, while `e.target` persists)
- [ ] `setTimeout` strips all properties from DOM event objects
- [ ] React 17+ converts all synthetic events into native `CustomEvent`s

> While React 17 removed event pooling so `e.target` stays readable asynchronously, `e.currentTarget` is still reset to `null` once event propagation finishes because the current handler element is no longer active.

## Q9
topic: TypeScript

Why does `React.FC` historically cause subtle issues when typing components with `children` in older React versions (pre-React 18)?

- [ ] `React.FC` forbade returning `null`
- [x] Pre-React 18 `@types/react` implicitly included `children?: ReactNode` on `React.FC` even for components that never rendered `children`
- [ ] `React.FC` disabled TypeScript's excess property checking
- [ ] `React.FC` could not be used with arrow functions

> Prior to `@types/react` v18, `React.FC` silently allowed callers to pass `children` to leaf components like `<Avatar>text</Avatar>`, hiding type bugs until explicit `PropsWithChildren` became required.

## Q10
topic: Hooks

What happens if you call `useEffect` with an empty dependency array `[]` inside a component that re-renders 10 times?

- [ ] The effect function is recreated and executed 10 times
- [x] The effect closure is created on mount, runs once after initial commit, and its cleanup runs only when the component unmounts
- [ ] The effect runs on mount and on every 5th render
- [ ] React skips creating the effect closure on subsequent renders

> Even though the inline arrow function is recreated during each render JS execution, React compares `[]` with `[]`, ignores the new closure, and never re-runs the effect until unmount.

## Q11
topic: React 19

How does `<form action={formAction}>` behave when a user submits a form with multiple `<button type="submit" formAction={customAction}>` buttons?

- [ ] The `<form>`'s `action` always overrides the button's `formAction`
- [x] React invokes the specific button's `formAction` with the form's `FormData` instead of the parent form's `action`
- [ ] React throws a conflicting form actions error
- [ ] Both `action` and `formAction` run sequentially

> React 19 supports per-button `formAction` overrides on `<button>` and `<input type="submit">`, routing submission and `useFormStatus` tracking to the clicked button's action.

## Q12
topic: Server Components

Why can't you pass a `useState` setter function from a Client Component up to a Server Component?

- [ ] Server Components cannot accept props of any kind
- [x] Server Components execute on the server before Client Components run in the browser, so client runtime functions do not exist during server rendering
- [ ] State setters are not valid JavaScript functions
- [ ] React strips all props starting with `set` during hydration

> Server Components render strictly on the server ahead of client execution; data flows one-way from Server Components down to Client Components via serializable props.
