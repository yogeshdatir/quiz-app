---
title: 'React Test 7'
tech: React
minutes: 15
---

## Q1

topic: Hooks

What problem occurs when `value` updates rapidly in this custom hook?

```tsx
function useLatest(value: number) {
  const ref = useRef(value);
  ref.current = value;
  return ref;
}
```

- [ ] `ref.current` stays locked to the initial `value`
- [x] Concurrent renders that get interrupted can leave `ref.current` pointing to an uncommitted render's value
- [ ] Mutating `ref.current` triggers an extra synchronous re-render
- [ ] `useRef` throws a warning when assigned outside `useEffect`

> Writing to `ref.current` during the render phase is an impure side effect; in concurrent rendering, an aborted render can mutate the ref before committing.

## Q2

topic: Rendering

In React 18+ `StrictMode` during development, what is the console output on mount?

```tsx
function Box() {
  console.log('render');
  useLayoutEffect(() => {
    console.log('layout');
    return () => console.log('layout cleanup');
  }, []);
  useEffect(() => {
    console.log('effect');
    return () => console.log('effect cleanup');
  }, []);
  return <div />;
}
```

- [ ] `render`, `layout`, `effect`, `render`, `layout`, `effect`
- [x] `render`, `render`, `layout`, `effect`, `layout cleanup`, `effect cleanup`, `layout`, `effect`
- [ ] `render`, `layout`, `layout cleanup`, `layout`, `effect`, `effect cleanup`, `effect`
- [ ] `render`, `render`, `effect`, `layout`, `effect cleanup`, `layout cleanup`

> `StrictMode` double-invokes the render function first, commits once (`layout`, `effect`), and then simulates an unmount/remount cycle of effects (`layout cleanup`, `effect cleanup`, `layout`, `effect`).

## Q3

topic: State

What is the output when the user clicks the button once?

```tsx
function App() {
  const [items, setItems] = useState(['a']);

  const add = () => {
    items.push('b');
    setItems(items);
  };

  console.log('rendered');
  return <button onClick={add}>{items.join(',')}</button>;
}
```

- [ ] Logs `'rendered'` and displays `a,b`
- [x] Does not re-render; still displays `a`
- [ ] Throws a read-only state mutation error
- [ ] Logs `'rendered'` twice and displays `a,b`

> Mutating `items` in place keeps the exact same array reference, so `Object.is(prevState, nextState)` evaluates to `true` and React bails out of rendering.

## Q4

topic: Concurrency

How does `useDeferredValue(query)` behave when `query` changes on every keystroke?

- [ ] It debounces `query` using a fixed 200ms timer
- [x] It first re-renders with the old deferred value, then schedules an interruptible background render with the new `query`
- [ ] It blocks input typing until expensive child renders finish
- [ ] It batches all `query` updates until the input loses focus

> `useDeferredValue` does not use a fixed timer; it returns the previous value during the urgent input render and spawns a low-priority background render that restarts if newer updates arrive.

## Q5

topic: Performance

When is `useCallback` actually effective at preventing child re-renders?

- [ ] Whenever a function is passed to a native DOM element like `<button onClick={fn} />`
- [x] When the function is passed as a prop to a `React.memo`-wrapped component or listed in a hook's dependency array
- [ ] Whenever a component has more than three `useState` hooks
- [ ] Automatically in all child components without `React.memo`

> Memoizing a function reference only matters when consumers compare prop/dependency references using `Object.is`, such as `React.memo` components or `useEffect` dependency arrays.

## Q6

topic: Hooks

What happens if `useImperativeHandle` is called without a dependency array?

```tsx
const Input = forwardRef((props, ref) => {
  const innerRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => ({
    focus: () => innerRef.current?.focus(),
  }));
  return <input ref={innerRef} />;
});
```

- [ ] The handle is created only once on mount
- [x] The create function runs after every render and updates `ref.current`
- [ ] React throws a missing dependency array error
- [ ] `ref.current` becomes `null` on subsequent renders

> Just like `useEffect`, omitting the dependency array in `useImperativeHandle` causes the factory function to re-run and reassign the exposed handle after every render.

## Q7

topic: Reconciliation

Why is using `Math.random()` as a `key` in a list harmful?

```tsx
{
  todos.map((todo) => <TodoItem key={Math.random()} todo={todo} />);
}
```

- [ ] React rejects floating-point numbers as keys
- [x] Every render generates new keys, forcing React to unmount and remount every item from scratch
- [ ] Keys must be globally unique across the entire `document`
- [ ] React caches the first random key and ignores subsequent renders

> Changing keys on every render breaks reconciliation, destroying DOM nodes, losing focus/state inside `TodoItem`, and re-running mount effects on every update.

## Q8

topic: Events

In React 17+, where does React attach its root event delegation listeners?

- [ ] Directly on each individual DOM element that has an `onClick` prop
- [ ] On the global `document` object
- [x] On the root DOM container passed to `createRoot(container)`
- [ ] On `window` during the capture phase only

> Since React 17, event listeners are attached to the root container (`createRoot(container)`) rather than `document`, allowing multiple React roots and micro-frontends to coexist cleanly.

## Q9

topic: Portals

How do React synthetic events behave inside a component rendered via `createPortal(child, document.body)`?

- [ ] Events bubble according to the physical DOM tree (`document.body` -> `html`)
- [x] Events bubble through the React component tree regardless of where the portal mounts in the DOM
- [ ] Synthetic events do not work inside portals; native listeners are required
- [ ] Events stop propagating at the portal boundary

> React propagates synthetic events along the virtual React fiber tree, so an `onClick` on an ancestor of the portal in JSX still catches clicks from inside the portal.

## Q10

topic: Context

What is the main drawback of storing fast-changing state (like mouse coordinates) alongside static actions in a single React Context?

- [ ] Context values cannot contain functions and objects together
- [x] Every consumer of that context re-renders on every mouse move, even if it only uses the static actions
- [ ] Context updates bypass React's batching scheduler
- [ ] `useContext` throws when a context updates more than 60 times per second

> `useContext` subscribes the component to the entire context value object; any change triggers a re-render in all consuming components unless the context is split.

## Q11

topic: TypeScript

What type should you use for a component prop that accepts any valid JSX child, strings, numbers, or fragments?

- [ ] `JSX.Element`
- [ ] `React.ReactElement`
- [x] `React.ReactNode`
- [ ] `React.ComponentType`

> `ReactNode` encompasses `ReactElement`, strings, numbers, booleans, `null`, `undefined`, and arrays/fragments, whereas `ReactElement` and `JSX.Element` exclude primitives like strings and `null`.

## Q12

topic: React 19

In React 19, how can a function component receive a `ref` from its parent?

- [ ] Only by wrapping the component in `forwardRef`
- [x] Directly as a regular prop (`function Input({ ref, ...props })`) without `forwardRef`
- [ ] By calling `useRef(props)` inside the component body
- [ ] By passing `innerRef` and configuring `refProp` on `createRoot`

> React 19 passes `ref` directly inside `props` to function components, deprecating the need for `forwardRef` in new code.
