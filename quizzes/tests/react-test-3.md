---
title: React Test 3
tech: React
minutes: 15
---

## Q1
topic: State

`count` is `0`. Result after one click?

```tsx
setCount(c => c + 1);
setCount(count + 5);
setCount(c => c + 1);
```

- [ ] 7
- [x] 6
- [ ] 2
- [ ] 5

> Queue: 1, then replaced by 5, then 6.

## Q2
topic: Rendering

What does Strict Mode do in development?

- [ ] Speeds up renders
- [ ] Blocks class components
- [x] Double-invokes renders and re-runs effects
- [ ] Type-checks props

> It exposes impure renders and missing cleanups.

## Q3
topic: Error handling

Which error does an Error Boundary catch?

- [ ] Error in an `onClick` handler
- [ ] Error in a `setTimeout`
- [ ] Rejected promise in an effect
- [x] Error thrown while a child renders

> Boundaries cover render, lifecycle and constructor errors.

## Q4
topic: Events

A click inside a portal bubbles to:

- [x] Its React tree ancestors
- [ ] Only DOM ancestors
- [ ] Nowhere
- [ ] Only `window`

> Synthetic events follow the React tree.

## Q5
topic: Code splitting

What does `React.lazy` need around it?

- [ ] `StrictMode`
- [x] `Suspense`
- [ ] A portal
- [ ] `forwardRef`

> `Suspense` shows the fallback while the chunk loads.

## Q6
topic: Concurrency

Which marks a state update as non-urgent?

- [ ] `useLayoutEffect`
- [ ] `flushSync`
- [x] `startTransition`
- [ ] `useId`

> Urgent updates can interrupt a transition.

## Q7
topic: Effects

How can a fetch effect avoid stale responses when `id` changes?

- [ ] Use `useMemo`
- [ ] Remove the dependency
- [ ] Add a key to the fetch
- [x] Abort or ignore the old request in cleanup

> `AbortController` or an `ignore` flag prevents race conditions.

## Q8
topic: Effects

What runs the effect on every render?

```tsx
const options = { id };
useEffect(() => connect(options), [options]);
```

- [x] `options` is a new object each render
- [ ] `id` is a primitive
- [ ] `connect` is external
- [ ] Missing `useCallback` on `id`

> Create the object inside the effect and depend on `id`.

## Q9
topic: Hooks

What is `useId` for?

- [ ] List keys
- [x] Matching IDs for accessibility attributes
- [ ] Database IDs
- [ ] Random numbers

> IDs stay consistent between server and client.

## Q10
topic: Patterns

Which pattern lets `<Tabs>` and `<Tabs.Item>` share implicit state?

- [ ] Higher-order component
- [ ] Render props
- [x] Compound components
- [ ] Container and presentational

> Usually built with Context.

## Q11
topic: State

When is `useReducer` preferred over `useState`?

- [ ] For one boolean
- [ ] To avoid re-renders
- [ ] For DOM access
- [x] When related state has many transitions

> It centralizes update logic.

## Q12
topic: TypeScript

Which types a generic list component's props?

- [x] `type Props<T> = { items: T[]; render: (item: T) => React.ReactNode }`
- [ ] `type Props = { items: any; render: any }`
- [ ] `type Props = { items: object; render: Function }`
- [ ] `type Props<T> = { items: T; render: T }`

> `T` flows from `items` into `render`.
