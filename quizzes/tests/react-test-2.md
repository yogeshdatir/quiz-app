---
title: React Test 2
tech: React
minutes: 15
---

## Q1
topic: Effects

What is logged on mount? (no Strict Mode)

```tsx
function Child() {
  useEffect(() => console.log('C'), []);
  return null;
}
function Parent() {
  useEffect(() => console.log('P'), []);
  return <Child />;
}
```

- [ ] P, C
- [x] C, P
- [ ] Only P
- [ ] Order is random

> Child effects run before parent effects.

## Q2
topic: Effects

When does an effect's cleanup run?

- [ ] Only on unmount
- [ ] Before every render
- [x] Before the effect re-runs and on unmount
- [ ] After paint on mount only

> Cleanup undoes the previous effect.

## Q3
topic: Effects

What does the screen show after 5 seconds?

```tsx
const [n, setN] = useState(0);
useEffect(() => {
  const t = setInterval(() => setN(n + 1), 1000);
  return () => clearInterval(t);
}, []);
return <p>{n}</p>;
```

- [ ] 5
- [ ] 0
- [ ] 4
- [x] 1

> Stale closure: `n` is always `0`. Use `setN(p => p + 1)`.

## Q4
topic: Memoization

`React.memo(Child)` still re-renders on every parent render. Likely cause?

- [x] Parent passes an inline object prop
- [ ] Child has no key
- [ ] Child uses TypeScript
- [ ] Parent uses `useRef`

> A new reference fails the shallow comparison.

## Q5
topic: State

How do you reset all state in `<Profile>` when `userId` changes?

- [ ] `useMemo`
- [x] `<Profile key={userId} />`
- [ ] `React.memo`
- [ ] `useLayoutEffect` with `[]`

> A new key remounts the component.

## Q6
topic: Context

Which statement about Context is true?

- [ ] Only the direct child re-renders
- [ ] `memo` blocks context updates
- [x] Consumers re-render when the provider value changes
- [ ] It replaces all state libraries

> Comparison is by reference, so memoize object values.

## Q7
topic: Effects

Which hook runs after DOM updates but before the browser paints?

- [ ] `useEffect`
- [ ] `useMemo`
- [ ] `useDeferredValue`
- [x] `useLayoutEffect`

> Use it to measure layout without flicker.

## Q8
topic: Hooks

Which is a rule of hooks?

- [x] Call hooks at the top level of components or custom hooks
- [ ] Call hooks inside loops if keyed
- [ ] Call hooks in event handlers
- [ ] Call hooks only once per file

> React relies on a consistent call order.

## Q9
topic: Hooks

Two components call the same `useToggle()` custom hook. Their state is:

- [ ] Shared
- [x] Independent
- [ ] Shared if siblings
- [ ] Global

> Custom hooks share logic, not state.

## Q10
topic: State

What should a reducer be?

- [ ] Async
- [ ] Mutating
- [x] Pure
- [ ] A class

> Same state and action must give the same result.

## Q11
topic: TypeScript

What is the type of `e` for an input's `onChange`?

- [ ] `React.MouseEvent`
- [ ] `Event`
- [ ] `React.FormEvent<HTMLFormElement>`
- [x] `React.ChangeEvent<HTMLInputElement>`

> This gives a typed `e.target.value`.

## Q12
topic: State

`fullName` comes from `first` and `last`. Best approach?

- [x] Compute it during render
- [ ] Store in state and sync with an effect
- [ ] Store in a ref
- [ ] Put it in context

> Derived data needs no state.
