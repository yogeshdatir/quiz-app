---
title: React Test 4
tech: React
minutes: 15
---

## Q1
topic: Rendering

What happens?

```tsx
function App() {
  const [n, setN] = useState(0);
  setN(n + 1);
  return <p>{n}</p>;
}
```

- [ ] Shows 1
- [ ] Shows 0
- [x] Too many re-renders error
- [ ] Shows 2

> Unconditional set during render loops.

## Q2
topic: Keys

Using array index as `key` is riskiest when:

- [ ] The list is static
- [ ] The list has one item
- [ ] Items are strings
- [x] Items are reordered or inserted

> State and DOM stick to the position, not the item.

## Q3
topic: Refs

What does the screen show after one click?

```tsx
const ref = useRef(0);
return (
  <button onClick={() => ref.current++}>
    {ref.current}
  </button>
);
```

- [x] 0
- [ ] 1
- [ ] undefined
- [ ] Error

> No re-render is triggered.

## Q4
topic: State

In React 18+, two `setState` calls in a `setTimeout` cause:

- [ ] Two renders
- [x] One batched render
- [ ] No render
- [ ] An error

> Automatic batching applies with `createRoot`.

## Q5
topic: State

What is logged by the first click, when `n` is `0`?

```tsx
setN(n + 1);
console.log(n);
```

- [ ] 1
- [ ] undefined
- [x] 0
- [ ] 2

> State is a snapshot for that render.

## Q6
topic: Memoization

When is `useMemo` most justified?

- [ ] Every variable
- [ ] Event handlers
- [ ] Fetching data
- [x] A measured expensive calculation

> Memoization has its own cost.

## Q7
topic: Concurrency

A search input lags because a heavy list filters on each keystroke. Which fits?

- [x] `useDeferredValue` for the list's query
- [ ] `useLayoutEffect`
- [ ] `flushSync`
- [ ] `useId`

> Typing stays urgent. Pair it with a memoized list.

## Q8
topic: Events

Which prevents default form submission?

- [ ] `return false`
- [x] `e.preventDefault()`
- [ ] `e.stopPropagation()`
- [ ] `e.persist()`

> `stopPropagation` only stops bubbling.

## Q9
topic: State

What does this component do to `title`?

```tsx
function Card({ title }: { title: string }) {
  const [t] = useState(title);
  return <h1>{t}</h1>;
}
```

- [ ] Updates with the prop
- [ ] Throws
- [x] Keeps only the initial value
- [ ] Resets every render

> `useState` reads its argument only at mount.

## Q10
topic: Patterns

Which is the recommended way to share stateful logic?

- [ ] Mixins
- [ ] Inheritance
- [ ] Global variables
- [x] Custom hooks

> Hooks compose without extra tree nesting.

## Q11
topic: Rendering

What does `<>...</>` do?

- [x] Groups children without a DOM node
- [ ] Creates a `div`
- [ ] Creates a portal
- [ ] Memoizes children

> Use `<Fragment key={id}>` when a key is needed.

## Q12
topic: TypeScript

Which type models exclusive request states safely?

- [ ] `{ loading: boolean; error: boolean; data?: User }`
- [x] `{ status: 'loading' } | { status: 'error'; error: Error } | { status: 'ok'; data: User }`
- [ ] `Record<string, any>`
- [ ] `User | any`

> A discriminated union rules out impossible states.
