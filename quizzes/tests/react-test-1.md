---
title: React Test 1
tech: React
minutes: 15
---

## Q1
topic: Rendering

What renders when `count` is `0`?

```tsx
return <div>{count && <Badge />}</div>;
```

- [ ] Nothing
- [x] `0`
- [ ] `false`
- [ ] `<Badge />`

> `&&` returns `0`, and React renders numbers. Use `count > 0 &&`.

## Q2
topic: State

`count` is `0`. What is it after one click?

```tsx
const onClick = (): void => {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
};
```

- [ ] 3
- [ ] 0
- [x] 1
- [ ] 2

> All three calls read the same render's `count`.

## Q3
topic: Keys

Why does a list item need a stable `key`?

- [ ] To style items
- [ ] To pass data to the child
- [ ] To sort the array
- [x] To match items between renders

> Keys give each item identity during reconciliation.

## Q4
topic: Refs

Which hook holds a mutable value without causing a re-render?

- [x] `useRef`
- [ ] `useState`
- [ ] `useReducer`
- [ ] `useMemo`

> Changing `ref.current` does not schedule a render.

## Q5
topic: Effects

When does this effect run?

```tsx
useEffect(() => { track(id); }, [id]);
```

- [ ] Every render
- [x] After mount and when `id` changes
- [ ] Only on mount
- [ ] Before every paint

> React compares dependencies with `Object.is`.

## Q6
topic: Forms

What is a controlled input?

- [ ] Input read through a ref
- [ ] Input with `defaultValue`
- [x] Input whose value comes from React state
- [ ] Input inside a form

> State is the single source of truth.

## Q7
topic: State

What happens on click?

```tsx
items.push(newItem);
setItems(items);
```

- [ ] List updates
- [ ] React throws
- [ ] List renders twice
- [x] React may skip the re-render

> Same reference. Use `setItems([...items, newItem])`.

## Q8
topic: Memoization

Which hook memoizes a function reference?

- [x] `useCallback`
- [ ] `useEffect`
- [ ] `useRef`
- [ ] `useId`

> `useCallback(fn, deps)` keeps the reference while deps are unchanged.

## Q9
topic: State

Two siblings need the same state. What is the best first step?

- [ ] Global store
- [x] Lift state to the common parent
- [ ] Duplicate the state
- [ ] Use a ref in each

> Lifting state keeps one source of truth.

## Q10
topic: TypeScript

What is the correct type for a `children` prop that accepts anything renderable?

- [ ] `JSX.Element`
- [ ] `string`
- [x] `React.ReactNode`
- [ ] `React.FC`

> `ReactNode` covers elements, strings, numbers, arrays and null.

## Q11
topic: Effects

Where should a POST triggered by a Submit button go?

- [ ] In render
- [ ] In `useEffect` with `[]`
- [ ] In `useMemo`
- [x] In the submit event handler

> User-caused side effects belong in handlers.

## Q12
topic: State

How often is `expensive()` called here?

```tsx
const [v] = useState(() => expensive());
```

- [x] On initial render (twice in dev Strict Mode)
- [ ] Every render
- [ ] Only when `v` changes
- [ ] Never

> A lazy initializer runs only at mount.
