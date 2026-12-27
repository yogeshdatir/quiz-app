---
title: 'React Test 9'
tech: React
minutes: 15
---

## Q1

topic: Hooks

What happens in this component if `fetchUser` returns out-of-order responses when `userId` changes rapidly?

```tsx
useEffect(() => {
  fetchUser(userId).then((data) => {
    setUser(data);
  });
}, [userId]);
```

- [ ] React automatically cancels stale Promises created inside `useEffect`
- [x] A slower response for an older `userId` can overwrite a faster response for the newer `userId`
- [ ] `setUser` throws an error if called after `userId` changes
- [ ] React queues `.then` callbacks in strict dependency order

> Without a boolean `ignore` flag or `AbortController` in the effect cleanup, an older slow request resolving later will overwrite state set by a newer request.

## Q2

topic: Rendering

Why does React require component functions to be pure during the render phase?

- [ ] Pure functions execute faster in V8 JIT compilation
- [x] React may call a component function multiple times (e.g., StrictMode, concurrent rendering, or bailouts) before committing
- [ ] Impure functions cannot return JSX fragments
- [ ] React hashes the function body to detect prop changes

> Because concurrent rendering and `StrictMode` can invoke render functions repeatedly or discard incomplete renders, side effects during render cause bugs and inconsistent state.

## Q3

topic: State

When is `useReducer` preferable over multiple `useState` calls?

- [ ] Whenever a component has more than two boolean flags
- [x] When multiple state sub-values update together in complex transitions or the next state depends on several previous fields
- [ ] When you need state to persist across page reloads
- [ ] When updating state asynchronously inside `Promise.all`

> `useReducer` centralizes multi-field state transitions into a pure `dispatch(action)` function, keeping event handlers simple and avoiding stale closure issues across interdependent fields.

## Q4

topic: Performance

What does the React Compiler (formerly React Forget) primarily automate?

- [ ] Automatic code-splitting of every route component
- [x] Fine-grained memoization of values and callbacks during build time without manual `useMemo`/`useCallback`
- [ ] Converting client components into Server Components
- [ ] Eliminating the virtual DOM in favor of direct signals

> The React Compiler analyzes component data flow at compile time and inserts automatic memoization checks so components and hooks skip unnecessary recalculations and re-renders.

## Q5

topic: Concurrency

What happens if you pass a `Promise` created directly inside a Client Component's render body to React 19's `use()` hook?

```tsx
function Comments() {
  const data = use(fetchComments());
  return <div>{data.length}</div>;
}
```

- [ ] React caches `fetchComments()` by function name
- [x] Every render retry creates a brand-new pending Promise, causing an infinite Suspense loop
- [ ] `use()` blocks the main thread until `fetchComments()` resolves
- [ ] TypeScript forbids calling `fetch` inside a component body

> `use()` requires a stable, cached Promise (such as one passed from a Server Component or stored in a cache/state); creating a fresh Promise on each render causes `use()` to suspend endlessly.

## Q6

topic: Hooks

What does `useEffectEvent` (or the effect event pattern) solve in React?

- [ ] Running effects synchronously before browser paint
- [x] Reading the latest props or state inside an effect without re-triggering the effect when those values change
- [ ] Subscribing to global `window` events without cleanup functions
- [ ] Sharing event handlers across sibling components

> Effect Events extract non-reactive logic out of `useEffect`, allowing the callback to always see fresh props/state without being listed in the effect's dependency array.

## Q7

topic: Reconciliation

What happens when a component switches between rendering `<Counter />` directly vs. wrapping `<Counter />` in a `<div>`?

```tsx
{
  showWrapper ? (
    <div>
      <Counter />
    </div>
  ) : (
    <Counter />
  );
}
```

- [ ] `<Counter />` preserves its state and moves into the `<div>`
- [x] `<Counter />` unmounts completely and remounts with reset state
- [ ] React clones `<Counter />`'s fiber state onto the `<div>`
- [ ] Only `<Counter />`'s `useEffect` hooks re-run while `useState` stays intact

> At the same child slot, the element type changes from `Counter` to `'div'`, causing React to tear down the entire old subtree and mount a fresh `Counter`.

## Q8

topic: Refs

Why does `ref.current` equal `null` inside the body of a component during its first render?

```tsx
function Input() {
  const inputRef = useRef<HTMLInputElement>(null);
  console.log(inputRef.current);
  return <input ref={inputRef} />;
}
```

- [ ] `useRef` initializes asynchronously on the next microtask
- [x] DOM nodes are created and attached during the commit phase, which happens after the render phase finishes
- [ ] `inputRef` only populates after `useEffect` runs
- [ ] TypeScript strips initial ref values in strict mode

> During render, JSX only produces React elements; React creates the actual DOM nodes and assigns `ref.current` later during the commit phase.

## Q9

topic: Hydration

What causes a React hydration mismatch error?

- [ ] Using `useEffect` to fetch data on the client after mount
- [x] The server-rendered HTML markup differs from the JSX tree rendered during the initial client pass
- [ ] Passing props from a Server Component to a Client Component
- [ ] Rendering `<Suspense>` around a dynamic component

> During hydration, React expects the initial client render output to match the server-generated DOM; differences like `Date.now()` or `typeof window !== 'undefined'` checks during render trigger mismatches.

## Q10

topic: TypeScript

What is the return type of `useRef<HTMLDivElement>(null)` in `@types/react` (React 18 vs React 19)?

- [ ] In both versions, `.current` is readonly and cannot be reassigned
- [x] In React 18 it returns `RefObject<HTMLDivElement>` (readonly `.current`); in React 19 `useRef` always returns `RefObject<T>` with a mutable `.current`
- [ ] In both versions, passing `null` returns `MutableRefObject<HTMLDivElement | null>`
- [ ] Passing `null` forces the ref to be used only with callback refs

> In React 18 `@types/react`, `useRef<T>(null)` overloaded to `RefObject<T>` (making `.current` readonly unless typed `T | null`), whereas React 19 unified `RefObject<T>` with a mutable `.current`.

## Q11

topic: Context

Why does `createContext(defaultValue)` rarely use `defaultValue` in real applications?

- [ ] `defaultValue` is ignored in production builds
- [x] `defaultValue` is only used when a consuming component has no matching `<Context.Provider>` anywhere above it in the tree
- [ ] `defaultValue` is overwritten by `undefined` whenever a Provider mounts
- [ ] `defaultValue` only applies during server-side rendering

> Even if a Provider passes `value={undefined}`, React uses that Provider's value; `defaultValue` is strictly a fallback when no Provider exists above the consumer.

## Q12

topic: Forms

What does `useActionState` (React 19) return?

```tsx
const [state, dispatchAction, isPending] = useActionState(
  actionFn,
  initialState,
);
```

- [ ] `[data, error, reset]`
- [x] `[state, formAction, isPending]`
- [ ] `[value, setValue, submit]`
- [ ] `[status, action, optimisticState]`

> `useActionState` returns a tuple of the latest action return `state`, a wrapped `formAction` to pass to `<form action={...}>` or `startTransition`, and an `isPending` boolean.
