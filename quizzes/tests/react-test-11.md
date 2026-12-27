---
title: "React Test 11"
tech: React
minutes: 15
---

## Q1
topic: Rendering

What happens when a parent component updates state that is NOT passed to a memoized child, except for an inline JSX prop `icon={<Star />}`?

```tsx
const Button = memo(function Button({ icon }: { icon: ReactNode }) {
  return <button>{icon}</button>;
});

function Toolbar() {
  const [count, setCount] = useState(0);
  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>{count}</button>
      <Button icon={<Star />} />
    </>
  );
}
```

- [ ] `Button` skips re-rendering because `<Star />` has no props
- [x] `Button` re-renders every time because `<Star />` creates a new React element object on every render
- [ ] `Button` only re-renders if `Star` uses `useContext`
- [ ] React caches static JSX expressions automatically without the React Compiler

> Writing `<Star />` compiles to `jsx(Star, {})`, which allocates a fresh object reference on every `Toolbar` render, failing `memo`'s shallow prop comparison.

## Q2
topic: Hooks

Why does `useEffect` cleanup run BEFORE the new effect runs on re-render rather than waiting until component unmount?

- [ ] To free JavaScript garbage collection memory faster
- [x] To tear down subscriptions or timers tied to the previous render's props/state before establishing new ones for the updated values
- [ ] Because `useEffect` cleanups run synchronously during the render phase
- [ ] To prevent `useLayoutEffect` from blocking paint

> Running the previous render's cleanup right before applying the next render's effect keeps external side effects (like WebSocket rooms or event listeners) synchronized with the current props and state.

## Q3
topic: Concurrency

What happens when `startTransition` wraps an async function in React 19?

```tsx
startTransition(async () => {
  const result = await saveNote(text);
  setSaved(result);
});
```

- [ ] `isPending` turns `false` immediately when the first `await` suspends the function
- [x] `isPending` remains `true` across the `await` until the async function finishes and its state updates commit
- [ ] React throws an error because `startTransition` only accepts synchronous callbacks
- [ ] State updates after `await` run at urgent priority instead of transition priority

> React 19 extends `startTransition` to support async functions (Actions), keeping `isPending` active until all awaited steps and subsequent state transitions settle.

## Q4
topic: State

What is the risk of initializing state directly from a prop (`useState(props.initialValue)`) when the parent later changes `props.initialValue`?

- [ ] React throws a prop-to-state sync warning
- [x] The child's state ignores subsequent updates to `props.initialValue` because `useState` only reads its initial argument on mount
- [ ] The child unmounts and remounts automatically whenever `props.initialValue` changes
- [ ] `props.initialValue` overwrites user edits on every parent render

> `useState` ignores the initial value argument after the first render; to reset state when a prop identity changes, pass a changing `key` to the component.

## Q5
topic: Performance

Which Profiler metric helps you identify a component that rendered unnecessarily with identical output?

- [ ] `phase === "mount"`
- [x] `phase === "update"` where props and state appear unchanged while `actualDuration` is high
- [ ] `commitTime` being smaller than `startTime`
- [ ] `baseDuration` equal to `0`

> Inspecting `"update"` commits in React DevTools Profiler ("Why did this render?") pinpoints subtrees re-rendering purely due to parent renders or unstable prop references.

## Q6
topic: Refs

What happens if you pass a `ref` created with `useRef` to a DOM element inside a conditionally rendered block `{show && <input ref={ref} />}`?

- [ ] `ref.current` keeps pointing to the detached `<input>` node after `show` becomes `false`
- [x] React sets `ref.current` to the `<input>` DOM node when `show` is `true` and resets `ref.current` to `null` when `show` becomes `false`
- [ ] React throws a null-reference error when `show` toggles off
- [ ] `ref.current` becomes `undefined` on unmount

> React manages DOM ref lifecycles automatically during commit, assigning the element on mount and resetting `.current` back to `null` on unmount.

## Q7
topic: Reconciliation

Why does React preserve component state when only attributes/props change on the same element type at the same position?

```tsx
<Panel theme={isDark ? 'dark' : 'light'} />
```

- [ ] Because `Panel` is automatically wrapped in `memo`
- [x] React sees the same component function `Panel` at the same tree position, so it reuses the existing Fiber node and updates its props
- [ ] State is stored globally by component name rather than tree position
- [ ] `theme` changes only trigger CSS updates without calling `Panel`

> Reconciliation matches fibers by `(type, key)` at each tree position; when both stay identical, React keeps the existing instance and state intact while re-rendering with new props.

## Q8
topic: Context

What happens when two Providers of the same Context are nested inside each other?

```tsx
<ThemeContext.Provider value="dark">
  <ThemeContext.Provider value="light">
    <Consumer />
  </ThemeContext.Provider>
</ThemeContext.Provider>
```

- [ ] `Consumer` receives `"dark"` from the outermost Provider
- [x] `Consumer` reads `"light"` from the nearest ancestor Provider above it in the tree
- [ ] React merges both values into an array `["dark", "light"]`
- [ ] React logs a duplicate Context Provider error

> Context lookup walks up the fiber tree and resolves to the closest matching Provider above the calling component, enabling scoped overrides for subtrees.

## Q9
topic: TypeScript

What is the key difference between `React.ReactElement` and `React.ComponentType<P>`?

- [ ] `ReactElement` is a function; `ComponentType` is a JSX object
- [x] `ReactElement` is an already-instantiated JSX element (`<Foo />`), while `ComponentType<P>` is the component definition (`Foo`) that accepts props `P`
- [ ] `ComponentType` only accepts class components
- [ ] `ReactElement` includes strings and numbers, whereas `ComponentType` does not

> Use `ReactElement` when passing rendered JSX (`icon={<Star />}`) and `ComponentType<Props>` when passing a component reference to be rendered later (`Icon={Star}`).

## Q10
topic: Hooks

Why does `useSyncExternalStore` take a third optional `getServerSnapshot` function?

```tsx
useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
```

- [ ] To persist client store updates back to the server over HTTP
- [x] To provide a deterministic initial snapshot during SSR and hydration so server HTML matches the initial client render
- [ ] To throttle store notifications on slow devices
- [ ] To run `subscribe` inside Node.js during server rendering

> External browser stores (like `window.matchMedia` or `navigator.onLine`) do not exist on the server; `getServerSnapshot` supplies a consistent server/hydration value to prevent hydration mismatches.

## Q11
topic: React 19

What happens when you render `<link rel="stylesheet" href="/app.css" precedence="default" />` inside a React 19 component?

- [ ] The stylesheet loads after `useEffect` runs, causing a flash of unstyled content
- [x] React hoists the stylesheet to `<head>`, deduplicates it, and suspends revealing the subtree until the stylesheet finishes loading
- [ ] React inlines the CSS rules into a `<style>` attribute on the parent `<div>`
- [ ] The `precedence` prop is stripped as an invalid HTML attribute

> In React 19, stylesheets with a `precedence` attribute are hoisted to `<head>`, ordered by precedence, deduplicated across components, and coordinated with Suspense to prevent unstyled flashes.

## Q12
topic: Error Handling

Which error scenario is NOT caught by `react-dom`'s `onUncaughtError` / `onCaughtError` root options in React 19?

- [ ] Errors caught by an `ErrorBoundary` (`onCaughtError`)
- [ ] Render errors that bubble past all `ErrorBoundary` components (`onUncaughtError`)
- [x] Unhandled Promise rejections thrown inside a detached `setTimeout` outside React's render/lifecycle
- [ ] Errors thrown inside `useEffect` cleanup functions

> `createRoot` error callbacks (`onCaughtError`, `onUncaughtError`, `onRecoverableError`) report errors occurring within React's render, commit, hydration, and boundary lifecycles.
