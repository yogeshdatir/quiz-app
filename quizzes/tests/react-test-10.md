---
title: 'React Test 10'
tech: React
minutes: 15
---

## Q1

topic: Rendering

What happens when a parent component passes `children` to a wrapper component that updates its own state?

```tsx
function Wrapper({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);
  return (
    <div onClick={() => setCount((c) => c + 1)}>
      {count}
      {children}
    </div>
  );
}
```

- [ ] `children` re-renders every time `count` increments
- [x] `children` does not re-render because the `children` element reference passed from the parent is unchanged
- [ ] `children` unmounts and remounts on every click
- [ ] `Wrapper` must wrap `children` in `useMemo` to prevent re-renders

> Because `children` was created as a React element by `Wrapper`'s parent, its object reference stays identical when `Wrapper` re-renders its own state, so React bails out of re-rendering `children`.

## Q2

topic: Hooks

What happens if you pass a cleanup function that returns a Promise to `useEffect`?

```tsx
useEffect(() => {
  return async () => {
    await cleanup();
  };
}, []);
```

- [ ] React awaits the cleanup Promise before running the next effect
- [x] TypeScript flags a type error and React warns in dev because effect cleanups must be synchronous functions or `undefined`
- [ ] React schedules the Promise on the commit microtask queue
- [ ] The cleanup runs only when the browser tab closes

> React expects `useEffect` to return either nothing (`undefined`) or a synchronous cleanup function; returning a Promise (or an `async` effect function) triggers a TypeScript and runtime warning.

## Q3

topic: State

What is "derived state" and why is storing it in `useState` + `useEffect` considered an anti-pattern?

- [ ] Derived state causes memory leaks in `StrictMode`
- [x] Syncing derived state via `useEffect` triggers an extra stale render pass and risks out-of-sync values; computing it during render is simpler and faster
- [ ] `useState` cannot store values computed from props
- [ ] `useEffect` runs before props update, reading old values

> Calculating derived values directly during render (or wrapping expensive calculations in `useMemo`) avoids an unnecessary second render cycle caused by `setState` inside `useEffect`.

## Q4

topic: Concurrency

What is "tearing" in concurrent UI rendering?

- [ ] CSS layout shifts caused by missing image dimensions
- [x] Different parts of the UI displaying inconsistent values from the same external mutable store during a single render
- [ ] A memory leak when unmounting suspended components
- [ ] Dropping frames when animations run on the main thread

> Tearing happens when an external mutable store changes mid-render while React yields work, causing components rendered before and after the mutation to show conflicting data—which `useSyncExternalStore` prevents.

## Q5

topic: Performance

Why can wrapping every component in `React.memo` degrade performance?

- [ ] `React.memo` disables React's fiber reconciliation
- [x] For components whose props change on almost every render, `React.memo` adds shallow-comparison overhead on top of still rendering anyway
- [ ] `React.memo` keeps old component instances in memory forever
- [ ] `React.memo` blocks concurrent transitions

> `React.memo` only saves work when props frequently stay equal; if props like `children` or inline objects change every render, shallow comparison wastes CPU cycles without skipping renders.

## Q6

topic: Hooks

What is the execution order when a parent and child both define `useLayoutEffect` and `useEffect`?

- [ ] Parent `useLayoutEffect` -> Child `useLayoutEffect` -> Parent `useEffect` -> Child `useEffect`
- [x] Child `useLayoutEffect` -> Parent `useLayoutEffect` -> Child `useEffect` -> Parent `useEffect`
- [ ] Child `useEffect` -> Parent `useEffect` -> Child `useLayoutEffect` -> Parent `useLayoutEffect`
- [ ] Parent `useEffect` -> Child `useEffect` -> Parent `useLayoutEffect` -> Child `useLayoutEffect`

> React runs effects bottom-up (children before parents) during the commit phase, executing all `useLayoutEffect` hooks synchronously before paint and `useEffect` hooks asynchronously after paint.

## Q7

topic: React 19

What does `preload` from `react-dom` do in React 19?

```tsx
import { preload } from 'react-dom';
preload('/assets/hero.png', { as: 'image' });
```

- [ ] Suspends rendering until `/assets/hero.png` finishes downloading
- [x] Hints the browser to start fetching the resource early via a `<link rel="preload">` tag without blocking render
- [ ] Converts the image into a Base64 data URL at runtime
- [ ] Caches JSON API responses for the `use()` hook

> Resource hints like `preload`, `preinit`, and `prefetchDNS` in React 19 let components declaratively instruct the browser to fetch critical assets early while deduplicating tags in `<head>`.

## Q8

topic: Reconciliation

How does React distinguish between resetting state vs. preserving state for the same component type at the same position?

- [ ] By comparing the component's `displayName`
- [x] By checking if the `key` prop changed; a new `key` resets state, while the same `key` (or omitted `key`) preserves state
- [ ] By inspecting whether any props are `undefined`
- [ ] By checking if the component is wrapped in `Fragment`

> Even outside lists, changing a component's `key` (e.g., `<Chat key={recipientId} />`) forces React to unmount the old instance and initialize fresh state for the new recipient.

## Q9

topic: Portals

What happens to CSS styles when rendering a modal with `createPortal(<Modal />, document.body)`?

- [ ] `Modal` inherits CSS custom properties from its React parent tree even if mounted under `document.body`
- [x] `Modal` inherits CSS cascade rules from `document.body` (its actual DOM parent), not its React component parent
- [ ] Tailwind classes inside `Modal` stop working unless re-injected
- [ ] `Modal` is automatically rendered inside a Shadow DOM

> While React events and Context follow the virtual React tree, CSS inheritance (`font-size`, `color`, CSS variables scoped to a container `div`) follows the physical DOM hierarchy where the portal mounts.

## Q10

topic: TypeScript

How do you type a generic React component `List<T>` cleanly in TypeScript?

```tsx
function List<T>({
  items,
  renderItem,
}: {
  items: T[];
  renderItem: (item: T) => ReactNode;
}) {
  return <>{items.map(renderItem)}</>;
}
```

- [ ] Generic components cannot be written with the `function` keyword
- [x] Declare `<T>` on the function signature and type the props object using `T`
- [ ] Wrap the component in `React.FC<T>`
- [ ] Use `any` in the props and cast inside JSX

> `React.FC` does not support generic type parameters directly; defining a standard `function List<T>(props: ListProps<T>)` allows TypeScript to infer `T` automatically from JSX props.

## Q11

topic: Suspense

What happens if multiple sibling components inside a single `<Suspense>` boundary suspend?

- [ ] Each sibling shows its own copy of the fallback independently
- [x] The nearest `<Suspense>` boundary shows its fallback until all suspended siblings inside it resolve
- [ ] Only the first suspended sibling shows the fallback while others render partially
- [ ] React throws an error unless each async component has its own `<Suspense>`

> A `<Suspense>` boundary acts as an atomic loading unit: if any descendant suspends, the entire subtree inside that boundary is hidden behind the fallback until all of them are ready.

## Q12

topic: Server Components

Which constraint applies strictly to React Server Components (RSC)?

- [ ] They cannot import other Server Components
- [x] They cannot use client-side state/lifecycle hooks (`useState`, `useEffect`) or browser-only APIs (`window`)
- [ ] They cannot pass serializable props to Client Components
- [ ] They must be synchronous functions and cannot use `async/await`

> Server Components execute solely on the server (or at build time), so they can be `async` and access backend resources directly, but cannot use interactive hooks or browser globals.
