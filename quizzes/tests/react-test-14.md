---
title: "React Test 14"
tech: React
minutes: 15
---

## Q1
topic: Rendering

What happens when a parent component renders `<Child />` and `Child` throws an exception, while `Parent` also has a `useEffect`?

```tsx
function Parent() {
  useEffect(() => {
    console.log('Parent effect');
  }, []);
  return <BrokenChild />;
}
```

- [ ] `'Parent effect'` logs first, then the app crashes
- [x] Because the commit phase aborts when an uncaught render error unwinds the tree, `'Parent effect'` does not run
- [ ] `'Parent effect'` runs twice before unmounting
- [ ] `Parent` renders with `BrokenChild` replaced by `null`

> When an uncaught error occurs during rendering, React aborts committing that tree and unmounts mounted fibers cleanly without firing passive `useEffect` hooks for the failed commit.

## Q2
topic: Hooks

Why does `useReducer` allow accessing fresh props inside the reducer if you define the reducer function inside the component body?

```tsx
function Counter({ step }: { step: number }) {
  const [count, dispatch] = useReducer((state: number, action: 'inc') => {
    return state + step;
  }, 0);
  // ...
}
```

- [ ] React automatically binds `props` to every reducer function
- [x] Because the reducer is recreated on each render and React always invokes the latest reducer closure during `dispatch`, though care is needed if multiple actions queue before re-render
- [ ] Inline reducers are forbidden in React and throw an error
- [ ] `useReducer` caches the first reducer function and ignores new closures

> React executes the reducer function passed during the most recent render when computing the next state, giving inline reducers closure access to current props (though keeping reducers pure outside the component is usually cleaner).

## Q3
topic: Concurrency

What is the difference between `useDeferredValue(value, initialValue)` in React 19 vs. React 18?

- [ ] React 18 did not support `useDeferredValue`
- [x] React 19 adds an optional `initialValue` second parameter returned on the initial render before scheduling a background render with `value`
- [ ] React 19 removed `useDeferredValue` in favor of `useTransition`
- [ ] React 19 makes `useDeferredValue` synchronous on initial mount and updates

> React 19 introduced `useDeferredValue(value, initialValue)`, allowing initial mount renders to display a lightweight fallback value immediately and defer the heavy `value` render to the background.

## Q4
topic: State

What happens if you pass `NaN` to `setState` when the current state is already `NaN`?

```tsx
const [val, setVal] = useState(NaN);
// Later: setVal(NaN)
```

- [ ] React re-renders infinitely because `NaN !== NaN` with `===`
- [x] React bails out and does NOT re-render because `Object.is(NaN, NaN)` evaluates to `true`
- [ ] React converts `NaN` to `null`
- [ ] React logs a warning that `NaN` is an invalid state value

> React uses `Object.is` rather than `===` for state bailout checks specifically because `Object.is(NaN, NaN)` is `true` (and `Object.is(+0, -0)` is `false`).

## Q5
topic: Performance

How does splitting a large component tree using composition (lifting state into a small interactive leaf or wrapper) compare to `React.memo`?

- [ ] Composition requires `useCallback` on every prop
- [x] Composition avoids re-rendering static subtrees naturally via unchanged `children` references without shallow prop comparison overhead
- [ ] `React.memo` works on Server Components while composition does not
- [ ] Composition prevents `useContext` consumers from updating

> Isolating fast-changing state into a dedicated wrapper or leaf component lets unchanged sibling/children subtrees bail out automatically without needing `memo`, `useMemo`, or `useCallback`.

## Q6
topic: Refs

Why can't you pass a `ref` directly to a custom component in React 18 unless it is wrapped in `forwardRef`?

- [ ] Custom components cannot hold references to DOM nodes
- [x] React 18 reserves `key` and `ref` as special JSX props and strips them before passing `props` to function components
- [ ] `useRef` only works with HTML intrinsic elements
- [ ] TypeScript blocks `ref` on all non-DOM elements

> In React 18, `ref` is intercepted by the reconciler to attach to class instances or `forwardRef` components, so plain function components receive `undefined` if they try to destructure `props.ref`.

## Q7
topic: Reconciliation

What happens when you change the `key` on a `<Suspense key={tabId} fallback={<Spinner />}>` boundary?

- [ ] `<Suspense>` ignores `key` props
- [x] React unmounts the old subtree and immediately shows `<Spinner />` while the new tab's data loads, rather than keeping stale UI visible
- [ ] Both the old tab and `<Spinner />` render simultaneously
- [ ] React preserves the old tab's scroll position and state

> Changing the `key` on `<Suspense>` forces a fresh boundary mount so switching tabs immediately reveals the fallback skeleton instead of keeping previous tab state or triggering a transition freeze.

## Q8
topic: Events

What happens when a disabled `<button disabled onClick={handleClick}>` is clicked in React?

- [ ] `handleClick` still fires because React attaches listeners to the root container
- [x] React suppresses synthetic `onClick` and other mouse events on disabled form elements to match native browser behavior
- [ ] `handleClick` fires during the capture phase (`onClickCapture`) only
- [ ] React throws a warning if `onClick` is attached to a `disabled` button

> React's event system explicitly checks for the `disabled` attribute on interactive form controls (`button`, `input`, `select`, `textarea`) and blocks synthetic click/change events.

## Q9
topic: TypeScript

How do you type a `children` prop so that a component strictly rejects `children` (disallowing `<Divider>text</Divider>`)?

- [ ] `children?: null`
- [x] `children?: never`
- [ ] `children: void`
- [ ] Omit `React.FC` (standard functions already reject `children` unless declared in `Props`)

> In modern `@types/react` (18+), standard function components `function Divider(props: DividerProps)` reject `children` automatically unless `children` is explicitly included in `DividerProps`.

## Q10
topic: Hooks

What happens if a custom hook calls `useState` and is used in two different components `<A />` and `<B />`?

- [ ] `<A />` and `<B />` share the same `useState` value
- [x] Each component instance gets its own isolated hook state stored on its own Fiber node
- [ ] The second component overwrites the first component's state
- [ ] Custom hooks must accept a unique `id` argument to isolate state

> Custom hooks are purely a mechanism to reuse stateful logic; every call to a custom hook creates completely independent state and effect slots on the calling component's Fiber.

## Q11
topic: React 19

What does `preinit` from `react-dom` do compared to `preload`?

```tsx
import { preinit } from 'react-dom';
preinit('https://example.com/widget.js', { as: 'script' });
```

- [ ] `preinit` only works for images, while `preload` works for scripts
- [x] `preinit` both fetches and executes/applies the script or stylesheet immediately, whereas `preload` only downloads it for later use
- [ ] `preinit` runs on the server; `preload` runs on the client
- [ ] `preinit` blocks React hydration until the script finishes executing

> `preload` hints the browser to download a resource into cache early, while `preinit` eagerly fetches and executes a script or inserts and applies a stylesheet.

## Q12
topic: Server Components

Which pattern is valid when combining Server Components and Client Components?

- [ ] Importing a Server Component file inside a `'use client'` file
- [x] Passing a Server Action (`'use server'`) as a prop from a Server Component to a Client Component
- [ ] Passing a class instance with methods from a Server Component to a Client Component
- [ ] Calling `useEffect` inside an `async` Server Component

> Server Actions are serializable references across the RSC boundary, so a Server Component can pass a `'use server'` function down to a Client Component to invoke on form submission or click.
