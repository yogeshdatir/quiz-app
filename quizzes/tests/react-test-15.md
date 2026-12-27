---
title: "React Test 15"
tech: React
minutes: 15
---

## Q1
topic: Rendering

Why does React render components top-down (parent before child) during the render phase, yet run `useEffect` bottom-up (child before parent) during the commit phase?

- [ ] It is an arbitrary historical quirk from React 0.13
- [x] Parents must render first to determine which children exist and what props they receive; children's effects run first so parent effects can rely on child DOM nodes and refs already being initialized
- [ ] Running child effects first prevents infinite `setState` loops
- [ ] Parent effects run on the server while child effects run on the client

> By the time a parent's `useLayoutEffect` or `useEffect` executes, all descendant DOM nodes are mounted and descendant refs/effects have already initialized.

## Q2
topic: Hooks

What bug exists in this custom interval hook when `delay` stays `1000` ms, but `callback` changes on every render?

```tsx
function useInterval(callback: () => void, delay: number) {
  useEffect(() => {
    const id = setInterval(callback, delay);
    return () => clearInterval(id);
  }, [callback, delay]);
}
```

- [ ] `setInterval` throws an error if cleared too frequently
- [x] Every parent re-render creates a new `callback`, clearing and restarting the interval timer so it may never fire during frequent renders
- [ ] `callback` executes twice per tick
- [ ] `delay` resets to `0` when `callback` changes

> Including an unmemoized `callback` in `useEffect` dependencies resets the interval on every render; storing the latest callback in a ref (or Effect Event) lets the effect depend only on `[delay]`.

## Q3
topic: Concurrency

What happens when multiple state updates happen inside different `startTransition` calls within the same event tick?

- [ ] Each `startTransition` runs sequentially in a separate commit
- [x] React batches transition updates together into a single background transition render pass
- [ ] The second `startTransition` cancels the first one and discards its state updates
- [ ] Only the first `startTransition` sets `isPending` to `true`

> React groups concurrent transition updates occurring in the same tick into a single transition batch so intermediate states are not committed halfway.

## Q4
topic: State

What happens if you pass a function as the next state value to a `useState` setter (`setFn(() => newFn)`)?

- [ ] `fn` is set to `() => newFn`
- [x] React treats the outer function as a state updater `(prevState) => nextState`, invoking it and storing `newFn` as the state value
- [ ] React throws an error because functions cannot replace state values
- [ ] `setFn` ignores functions and keeps the previous state

> Just like `useState` initialization, `setState` interprets a function argument as an updater receiving `prevState`, so storing a function requires `setFn(() => myActualFunction)`.

## Q5
topic: Performance

Why can large inline objects in JSX (`style={{ color: 'red' }}`) still be harmless in many components, yet problematic in others?

- [ ] Inline `style` objects are cached by React's JSX runtime
- [x] Native DOM elements diff individual style keys efficiently, whereas passing inline objects to a `React.memo` child component breaks shallow prop equality and forces re-renders
- [ ] Inline objects cause memory leaks in V8 garbage collection
- [ ] `style` objects are ignored if the component uses `useMemo`

> On host DOM nodes like `<div style={{ color: 'red' }}>`, React patches only changed CSS properties; on `React.memo` components, new object references defeat memoization.

## Q6
topic: Refs

What is the difference between `createRef()` and `useRef()` inside a function component?

- [ ] `createRef()` persists the same ref across re-renders; `useRef()` creates a new one every render
- [x] `createRef()` creates a brand-new `{ current: null }` object on every render, whereas `useRef()` returns the same persistent ref object across the component's lifetime
- [ ] `createRef()` triggers re-renders on mutation; `useRef()` does not
- [ ] `useRef()` can only hold DOM elements, while `createRef()` holds any value

> `createRef()` was designed for class component instance fields; calling it inside a function component resets `.current` to `null` on every render.

## Q7
topic: Reconciliation

What happens if you move a component from one branch of the JSX tree to another without changing its `key` (e.g., from `<aside><Video /></aside>` to `<main><Video /></main>`)?

- [ ] React moves the existing `<video>` DOM node into `<main>` without interrupting playback
- [x] React unmounts `<Video />` from `<aside>` and mounts a brand-new `<Video />` in `<main>`, resetting playback and state
- [ ] React duplicates `<Video />` in both `<aside>` and `<main>`
- [ ] React throws a cross-parent key collision error

> Reconciliation compares children only within the same parent fiber; changing a component's parent in the tree always unmounts the old subtree and mounts a new one.

## Q8
topic: Context

Why might `useContext` cause a component wrapped in `React.memo` to re-render anyway?

- [ ] `React.memo` disables `useContext` subscriptions
- [x] `React.memo` only skips re-renders triggered by parent prop changes; when a subscribed Context value changes, `useContext` always triggers a re-render in that consumer
- [ ] `useContext` mutates the component's props object internally
- [ ] `React.memo` forces all context consumers to re-render on every parent render

> `React.memo` guards the top-down prop boundary, while `useContext` creates a direct subscription to the Provider that bypasses intermediate `memo` barriers whenever the context value changes.

## Q9
topic: TypeScript

What does `React.ComponentPropsWithRef<'input'>` include in React 19?

- [ ] All `<input>` attributes except `ref`
- [x] All `<input>` attributes including `ref?: React.Ref<HTMLInputElement>`
- [ ] Only `ref` and `key` without HTML input attributes
- [ ] A readonly `ref` that cannot be passed to `<input>`

> `ComponentPropsWithRef<'input'>` (equivalent to `ComponentProps<'input'>` in React 19) includes all native input props alongside `ref?: Ref<HTMLInputElement>`.

## Q10
topic: Hooks

What happens if you call `setState` inside `useEffect` with no dependency array (`useEffect(() => { setCount(count + 1); })`)?

- [ ] React runs the effect once and stops
- [x] Every render triggers `useEffect`, which updates state and schedules another render, creating an infinite render-effect loop
- [ ] React batches the updates and renders twice
- [ ] `useEffect` throws `"Too many re-renders"` synchronously before painting

> Unlike unconditional `setState` during render (which throws synchronously), an unguarded `setState` inside `useEffect` causes an asynchronous infinite loop that repeatedly paints and re-renders.

## Q11
topic: React 19

What happens when a form uses `useActionState` and the server/client action throws an unhandled error?

- [ ] `state` automatically becomes `{ error: message }`
- [x] The error bubbles up to the nearest `ErrorBoundary` and `isPending` resets to `false`
- [ ] `useActionState` retries the action 3 times automatically
- [ ] The browser reloads the entire page

> Expected validation errors should be returned as serializable state objects from the action; unexpected thrown exceptions propagate to the nearest `ErrorBoundary`.

## Q12
topic: Suspense

Why is initiating data fetching *before* rendering (render-as-you-fetch) faster than fetching inside `useEffect` (fetch-on-render)?

- [ ] `useEffect` fetches use lower HTTP network priority
- [x] Fetch-on-render waits for the component to mount and paint before starting the request (creating waterfalls), whereas render-as-you-fetch starts network requests immediately alongside rendering
- [ ] `useEffect` blocks the main thread while waiting for `fetch`
- [ ] Render-as-you-fetch caches responses permanently in the browser

> Starting fetches on route navigation or event handlers lets network requests and React rendering proceed in parallel, avoiding child-component request waterfalls.
