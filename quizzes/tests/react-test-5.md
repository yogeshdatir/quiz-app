---
title: React Test 5
tech: React
minutes: 15
---

## Q1
topic: State

A component's state is preserved between renders when it:

- [ ] Has the same props
- [ ] Is wrapped in `memo`
- [x] Has the same type and position (and key)
- [ ] Uses `useRef`

> State is tied to its place in the tree.

## Q2
topic: Rendering

What is wrong here?

```tsx
function List() {
  const Row = () => <input />;
  return <Row />;
}
```

- [ ] `input` needs a key
- [ ] `Row` needs `memo`
- [ ] Nothing
- [x] `Row` remounts on every `List` render

> A new component type each render loses state. Define it outside.

## Q3
topic: Context

Context value `{ user, logout }` re-renders all consumers. First fix?

- [x] Memoize the value and `logout`
- [ ] Use `useLayoutEffect`
- [ ] Add keys to consumers
- [ ] Use a ref for the provider

> `useMemo` plus `useCallback` keeps the reference stable.

## Q4
topic: Rendering

What does `flushSync` do?

- [ ] Clears state
- [x] Applies updates to the DOM synchronously
- [ ] Delays rendering
- [ ] Cancels effects

> Use sparingly, as it hurts performance.

## Q5
topic: Performance

Which tool finds why components render slowly?

- [ ] Vite HMR
- [ ] ESLint
- [x] React DevTools Profiler
- [ ] `tsc`

> It shows commit times and render causes.

## Q6
topic: Tooling

How are env variables exposed to client code in Vite (default)?

- [ ] `process.env.X`
- [ ] Any name in `.env`
- [ ] `window.env.X`
- [x] `import.meta.env.VITE_X`

> Only `VITE_` prefixed variables are exposed. Never put secrets there.

## Q7
topic: Patterns

What is a render prop?

- [x] A function prop that returns UI
- [ ] A prop named `key`
- [ ] A CSS prop
- [ ] A ref callback

> The component owns logic, the caller owns markup.

## Q8
topic: Hooks

Which hook subscribes safely to an external store?

- [ ] `useEffect` only
- [x] `useSyncExternalStore`
- [ ] `useImperativeHandle`
- [ ] `useDebugValue`

> It avoids tearing in concurrent rendering.

## Q9
topic: Refs

What does `useImperativeHandle` customize?

- [ ] Effect timing
- [ ] Context value
- [x] What a parent receives through a ref
- [ ] Event bubbling

> It exposes a limited API such as `focus()`.

## Q10
topic: Rendering

In hydration, React:

- [ ] Fetches data
- [ ] Deletes server HTML
- [ ] Compiles JSX
- [x] Attaches to existing server HTML

> Server and client output must match.

## Q11
topic: State

Which optimistic update approach is safest?

- [x] Update UI, then roll back on failure
- [ ] Update UI and ignore errors
- [ ] Mutate state directly
- [ ] Reload the page

> Fast feedback with correct final state.

## Q12
topic: TypeScript

What type is best for a ref to a button?

- [ ] `useRef<any>(null)`
- [x] `useRef<HTMLButtonElement>(null)`
- [ ] `useRef<Button>()`
- [ ] `useState<HTMLElement>()`

> It gives typed access to DOM methods.
