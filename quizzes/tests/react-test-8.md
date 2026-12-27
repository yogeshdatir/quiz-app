---
title: 'React Test 8'
tech: React
minutes: 15
---

## Q1

topic: Rendering

What happens if a component calls `setState` directly inside its render body unconditionally?

```tsx
function Broken() {
  const [n, setN] = useState(0);
  setN(n + 1);
  return <div>{n}</div>;
}
```

- [ ] React batches the update and renders `1`
- [x] React throws `"Too many re-renders. React limits the number of renders to prevent an infinite loop."`
- [ ] `setN` is ignored until `useEffect` runs
- [ ] The browser freezes silently with no error thrown

> Calling a state setter unconditionally during render immediately schedules another render in a tight loop until React hits its render limit (25 updates) and throws an invariant error.

## Q2

topic: State

When is passing an initializer function `useState(() => compute())` beneficial over `useState(compute())`?

- [ ] Whenever `compute()` returns a primitive number or boolean
- [x] When `compute()` is expensive, because the initializer function runs only on the initial mount
- [ ] When you want `compute()` to re-run whenever props change
- [ ] When `compute()` returns a Promise

> `useState(compute())` invokes `compute()` on every render and discards the return value after mount, whereas `useState(() => compute())` invokes the function lazily once on mount.

## Q3

topic: Hooks

What happens in this `useEffect` cleanup when `roomId` changes from `'general'` to `'random'`?

```tsx
useEffect(() => {
  const conn = createConnection(roomId);
  conn.connect();
  return () => conn.disconnect();
}, [roomId]);
```

- [ ] `'random'` connects first, then `'general'` disconnects
- [x] `'general'` disconnects after the `'random'` render commits, then `'random'` connects
- [ ] `'general'` disconnects before `'random'` renders
- [ ] Neither disconnects until the component unmounts

> After React commits the new DOM for `'random'`, it runs the previous effect's cleanup (`'general'` disconnects) and then runs the new effect (`'random'` connects).

## Q4

topic: Concurrency

Which statement accurately describes `useOptimistic` in React 19?

- [ ] It automatically persists optimistic state to `localStorage`
- [x] It shows a temporary state value while an async Action is pending, then reverts to the authoritative state once the Action finishes
- [ ] It rolls back failed network requests by re-running `fetch`
- [ ] It can only be used inside Server Components

> `useOptimistic` overlays a temporary optimistic state during an active transition/Action and automatically settles back to the base prop/state value when the transition completes.

## Q5

topic: Performance

Why does `Profiler`'s `onRender` callback receive both `actualDuration` and `baseDuration`?

- [ ] `actualDuration` includes network time; `baseDuration` excludes it
- [x] `actualDuration` is the time spent rendering the current update, while `baseDuration` estimates worst-case render time without memoization
- [ ] `baseDuration` is the time spent in `useEffect`; `actualDuration` is render time
- [ ] `actualDuration` measures commit phase; `baseDuration` measures layout phase

> Comparing `actualDuration` against `baseDuration` reveals how effectively `memo`, `useMemo`, and `useCallback` reduced work during that specific commit.

## Q6

topic: Refs

What is the difference between passing an object ref vs. a callback ref (`ref={(node) => ...}`) to a DOM element?

- [ ] Callback refs only run on initial mount and never on unmount
- [x] A callback ref runs synchronously during commit whenever the DOM node attaches (`node`) or detaches (`null`)
- [ ] Object refs trigger a re-render when `.current` changes; callback refs do not
- [ ] Callback refs cannot be used with TypeScript strict mode

> React invokes callback refs with the DOM instance when mounting and with `null` when unmounting, making them ideal for measuring nodes or attaching observers dynamically.

## Q7

topic: React 19

What is a key difference between `use(Promise)` and `useContext(Context)` in React 19?

- [ ] `use` can only be called at the top level of a component
- [x] `use` can be called conditionally inside `if` blocks and loops
- [ ] `use` does not trigger `<Suspense>` boundaries when given a pending Promise
- [ ] `use` caches Promises automatically across re-renders

> Unlike standard hooks, `use()` is not bound by the Rules of Hooks regarding conditional calls and can be invoked inside `if` statements or loops (though still inside a component or hook).

## Q8

topic: Reconciliation

What happens when two sibling elements share the same `key` inside a `.map()` list?

- [ ] React merges their props into a single DOM node
- [x] React logs a duplicate key warning and may reuse or drop state/elements unpredictably
- [ ] React automatically appends the array index to make keys unique
- [ ] The build fails during JSX compilation

> Duplicate keys among siblings violate React's reconciliation contract, emitting a dev warning and causing mismatched fiber state or skipped updates.

## Q9

topic: Error Handling

How can you reset an `ErrorBoundary` after an error has been caught?

- [ ] Call `ErrorBoundary.reset()` globally
- [x] Change a `key` prop on the `<ErrorBoundary>` or call `this.setState({ hasError: false })` inside the boundary
- [ ] Wrap the `ErrorBoundary` in `<Suspense>`
- [ ] Throw `null` inside the fallback component

> Passing a changing `key` (such as the current route pathname) remounts the `ErrorBoundary` cleanly, or a reset button inside the boundary can clear its internal error state.

## Q10

topic: Hooks

Why does `useId()` generate strings containing colons (such as `:r1:`) in React 18?

- [ ] To prevent the ID from being valid in HTML `id` attributes
- [x] To ensure generated IDs are valid in HTML while throwing if passed to `document.querySelector()` without escaping, encouraging refs instead
- [ ] To encode the component's fiber depth in hexadecimal
- [ ] To mark the element for server-side hydration exclusion

> Colons are valid in HTML `id` attributes (like `htmlFor`), while intentionally failing unescaped CSS selectors (`querySelector(':r1:')`) so developers use `useRef` instead of manual DOM queries.

## Q11

topic: TypeScript

What does `ComponentPropsWithoutRef<'button'>` provide compared to `ComponentProps<'button'>`?

- [ ] It removes `children` and `className`
- [x] It includes all native `<button>` attributes except `ref`, avoiding `ref` type mismatches when wrapping components
- [ ] It makes all event handlers optional
- [ ] It restricts props strictly to ARIA attributes

> `ComponentPropsWithoutRef<'button'>` extracts native button attributes while omitting `ref`, which prevents type conflicts when forwarding or customizing refs.

## Q12

topic: Forms

In React 19, how does `<form action={fn}>` handle a transition when `fn` is an `async` function?

- [ ] It blocks the UI synchronously until `fn` resolves
- [x] React automatically wraps the async action in a transition, tracks pending state via `useFormStatus`, and resets uncontrolled inputs on success
- [ ] It converts form data to JSON and sends a `POST` request automatically
- [ ] It throws an error unless `e.preventDefault()` is called inside `fn`

> Passing a function to `<form action={fn}>` in React 19 automatically prevents default navigation, runs `fn(formData)` inside a transition, exposes status via `useFormStatus`, and resets uncontrolled fields.
