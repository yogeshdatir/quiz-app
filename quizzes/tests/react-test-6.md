---
title: 'React Test 6'
tech: React
minutes: 15
---

## Q1

topic: Rendering

What happens during the initial render of `Parent` when `count` starts at `0`?

```tsx
function Child({ onMount }: { onMount: () => void }) {
  useEffect(() => {
    onMount();
  }, [onMount]);
  return <span>Child</span>;
}

function Parent() {
  const [count, setCount] = useState(0);
  useLayoutEffect(() => {
    setCount(1);
  }, []);
  return <Child onMount={() => console.log(count)} />;
}
```

- [ ] Logs `0` once
- [x] Logs `0`, then logs `1`
- [ ] Logs `1` once
- [ ] Triggers an infinite render loop

> `useLayoutEffect` runs synchronously before paint, causing a second render pass before passive `useEffect` hooks flush, so both the `0` and `1` effects execute in order.

## Q2

topic: State

What is logged when `handleClick` executes once in React 18+?

```tsx
function Counter() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setTimeout(() => {
      setCount((c) => c + 1);
      setCount(count + 2);
      setCount((c) => c + 1);
    }, 0);
  };

  console.log('render:', count);
  return <button onClick={handleClick}>Click</button>;
}
```

- [ ] `render: 0`, then `render: 4`
- [x] `render: 0`, then `render: 3`
- [ ] `render: 0`, `render: 1`, `render: 2`, `render: 3`
- [ ] `render: 0`, then `render: 2`

> React 18 automatically batches state updates inside `setTimeout`, and the queued updates evaluate as `0 -> 1 -> (0 + 2 = 2) -> (2 + 1 = 3)`.

## Q3

topic: Hooks

Why does `useEffect` run again on every re-render of `Tracker` even when `config.id` does not change?

```tsx
function Tracker({ id }: { id: string }) {
  const config = { id };

  useEffect(() => {
    track(config.id);
  }, [config]);

  return null;
}
```

- [ ] `useEffect` performs deep equality checks on objects
- [ ] `track` is missing from the dependency array
- [x] `config` gets a new object reference on every render
- [ ] `id` is coerced to a new string primitive each render

> React compares dependencies with `Object.is`, and because `config` is recreated as a fresh object literal on every render, `Object.is(prevConfig, nextConfig)` is always `false`.

## Q4

topic: Concurrency

In React 18/19, what does `isPending` become immediately after `startTransition` is called?

```tsx
const [isPending, startTransition] = useTransition();
```

- [ ] `false` until the transition finishes committing
- [x] `true` via an urgent render before the transition renders
- [ ] `true` only if the transition takes longer than 50ms
- [ ] `undefined` until the first state update inside the callback

> Calling `startTransition` first schedules an urgent state update setting `isPending` to `true`, then processes the transition update at lower priority.

## Q5

topic: Performance

Which issue prevents `MemoChild` from skipping re-renders when `App` updates `text`?

```tsx
const MemoChild = memo(function Child({ items }: { items: number[] }) {
  return <div>{items.length}</div>;
});

function App() {
  const [text, setText] = useState('');
  const raw = [1, 2, 3];
  const filtered = useMemo(() => raw.filter((n) => n > 1), [raw]);

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <MemoChild items={filtered} />
    </>
  );
}
```

- [ ] `memo` does not shallow-compare array props
- [ ] `useMemo` ignores dependencies that are arrays
- [x] `raw` is recreated on every render, invalidating `useMemo`
- [ ] `MemoChild` must use `useCallback` internally

> Because `raw` is defined inline during render, its reference changes every time `App` renders, causing `useMemo` to recompute and return a new `filtered` array reference.

## Q6

topic: Refs

What is logged when the button is clicked?

```tsx
function Timer() {
  const countRef = useRef(0);
  const [, forceRender] = useState({});

  const increment = () => {
    countRef.current += 1;
    console.log('ref:', countRef.current);
  };

  console.log('render:', countRef.current);
  return <button onClick={increment}>Add</button>;
}
```

- [ ] `render: 0`, then `ref: 1` and `render: 1`
- [x] `render: 0`, then `ref: 1` with no new render
- [ ] `render: 0`, then `render: 1` and `ref: 1`
- [ ] An error because mutating `ref.current` in an event handler is forbidden

> Mutating `ref.current` updates the mutable container synchronously without notifying React to schedule a re-render.

## Q7

topic: Error Handling

Which error will the `ErrorBoundary` below fail to catch?

```tsx
<ErrorBoundary fallback={<p>Error</p>}>
  <Widget />
</ErrorBoundary>
```

- [ ] An error thrown inside `Widget`'s `useLayoutEffect`
- [ ] An error thrown during `Widget`'s render phase
- [x] An error thrown inside an `onClick` handler in `Widget`
- [ ] An error thrown inside `Widget`'s `componentDidMount`

> Error boundaries only catch errors thrown during rendering, lifecycle methods, and constructors of the tree below them, not inside asynchronous callbacks or event handlers.

## Q8

topic: Context

When `ThemeProvider` re-renders because `user` state changes, which components re-render?

```tsx
const ThemeContext = createContext('dark');

const StaticBox = memo(function StaticBox() {
  const theme = useContext(ThemeContext);
  return <div>{theme}</div>;
});

function App() {
  const [user, setUser] = useState('Ada');
  return (
    <ThemeContext.Provider value="dark">
      <button onClick={() => setUser('Grace')}>{user}</button>
      <StaticBox />
    </ThemeContext.Provider>
  );
}
```

- [ ] Both `App` and `StaticBox` re-render
- [x] Only `App` re-renders; `StaticBox` skips rendering
- [ ] Neither `App` nor `StaticBox` re-renders
- [ ] `StaticBox` re-renders because `useContext` bypasses `memo`

> Although `useContext` bypasses `memo` when the context value changes, here the `value` remains `'dark'` (`Object.is('dark', 'dark')` is `true`), so `StaticBox` does not re-render.

## Q9

topic: Reconciliation

What happens to the `<input>` state when `isAdmin` toggles from `false` to `true`?

```tsx
function Profile({ isAdmin }: { isAdmin: boolean }) {
  return (
    <div>
      {isAdmin ? (
        <input key="admin" placeholder="Admin code" />
      ) : (
        <input key="user" placeholder="User code" />
      )}
    </div>
  );
}
```

- [ ] The typed text is preserved and only the placeholder updates
- [x] The old input unmounts and a new empty input mounts
- [ ] React throws a duplicate key warning
- [ ] The input blurs while preserving its DOM node and value

> Changing the `key` prop on elements at the same tree position instructs React to destroy the previous component instance and mount a brand-new DOM node.

## Q10

topic: Hooks

What happens if `useSyncExternalStore`'s `getSnapshot` returns a newly created object `{ width: window.innerWidth }` on every call?

```tsx
function useWidth() {
  return useSyncExternalStore(subscribe, () => ({
    width: window.innerWidth,
  }));
}
```

- [ ] React shallow-compares the returned object keys
- [x] React enters an infinite loop and throws an error
- [ ] The component updates only when `window.innerWidth` changes
- [ ] `subscribe` is re-invoked on every render

> `useSyncExternalStore` checks snapshot equality with `Object.is`; returning a new object reference every time makes React think the store changed during render, causing an infinite loop.

## Q11

topic: TypeScript

Why does TypeScript reject passing `ref` directly to `CustomInput` in React 18 without `forwardRef`?

```tsx
function CustomInput(props: React.ComponentProps<'input'>) {
  return <input {...props} />;
}
```

- [ ] `ComponentProps<'input'>` omits `ref` from its definition
- [x] In React 18, `ref` is a special JSX prop stripped before `props` reaches function components
- [ ] HTML `<input>` elements cannot accept object refs in TypeScript
- [ ] `ComponentPropsWithoutRef` must be used instead

> Prior to React 19, `ref` is handled specially by JSX and is not passed inside the `props` object to standard function components unless wrapped in `forwardRef`.

## Q12

topic: Suspense

What happens when `DataView` suspends by throwing a Promise while wrapped in `<Suspense fallback={<Spinner />}>`?

- [ ] React unmounts sibling trees outside `<Suspense>`
- [x] React hides the suspended tree, renders `<Spinner />`, and retries rendering `DataView` when the Promise settles
- [ ] React cancels all `useEffect` hooks in ancestor components
- [ ] React switches the root to synchronous legacy rendering

> When a component suspends, React unwinds rendering up to the nearest `<Suspense>` boundary, displays its `fallback`, and re-attempts rendering the subtree once the thrown Promise resolves.
