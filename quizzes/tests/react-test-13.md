---
title: "React Test 13"
tech: React
minutes: 15
---

## Q1
topic: Rendering

What happens when a component throws an error inside `useEffect` and there is an `ErrorBoundary` wrapping it?

```tsx
<ErrorBoundary fallback={<Fallback />}>
  <ComponentThatThrowsInEffect />
</ErrorBoundary>
```

- [ ] The `ErrorBoundary` fails to catch it because `useEffect` runs asynchronously after paint
- [x] React catches errors thrown inside `useEffect` and `useLayoutEffect` and propagates them to the nearest `ErrorBoundary`
- [ ] Only `useLayoutEffect` errors are caught; `useEffect` errors crash the page
- [ ] The error is swallowed silently unless `window.onerror` is registered

> Unlike DOM event handlers (`onClick`) or arbitrary `setTimeout` callbacks, React explicitly wraps `useEffect` and `useLayoutEffect` execution so thrown errors bubble to the nearest `ErrorBoundary`.

## Q2
topic: Hooks

What happens if `useMemo`'s factory function reads a prop `multiplier` that was forgotten in the dependency array?

```tsx
const total = useMemo(() => price * multiplier, [price]);
```

- [ ] React automatically detects `multiplier` and adds it at runtime
- [x] `total` updates when `price` changes, but uses a stale `multiplier` when only `multiplier` changes
- [ ] `total` becomes `NaN` on the second render
- [ ] React throws a stale closure exception in development

> `useMemo` only re-evaluates its callback when an item in its dependency array changes (`Object.is`), returning the cached result from an earlier closure when omitted dependencies update.

## Q3
topic: Concurrency

In React 19, what does `useActionState`'s `permalink` third parameter enable?

```tsx
const [state, formAction] = useActionState(updateCart, initialState, '/cart/updated');
```

- [ ] Caching form responses in browser `localStorage` under that URL key
- [x] Progressive enhancement so forms submitted before JavaScript hydration navigate to `permalink` with fallback support
- [ ] Redirecting the browser via `history.pushState` after every action
- [ ] Restricting the action to only run when `window.location.pathname` matches

> The optional `permalink` argument supports progressive enhancement in SSR frameworks, allowing `<form>` submissions to work even before the client bundle finishes hydrating.

## Q4
topic: State

Why does React recommend normalizing deeply nested state (like a list of comments inside posts inside categories)?

- [ ] Deeply nested objects cannot be serialized by `useState`
- [x] Updating a deeply nested item requires cloning every ancestor level immutably, whereas flat normalized maps by ID make updates `O(1)` and avoid unnecessary re-renders
- [ ] `Object.is` fails on objects nested more than 3 levels deep
- [ ] React DevTools cannot inspect objects deeper than 4 levels

> Flat, ID-indexed state structures simplify immutable updates and let individual item components subscribe only to their own entity ID rather than re-rendering the entire tree.

## Q5
topic: Performance

Why does creating a context provider component that accepts `children` (`<ThemeProvider><App /></ThemeProvider>`) prevent `<App />` from re-rendering when `ThemeProvider`'s internal state updates?

```tsx
function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState('dark');
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
```

- [ ] `<ThemeContext.Provider>` automatically memoizes all descendants
- [x] `<App />` was created outside `ThemeProvider`, so `children` keeps the same element reference; only components calling `useContext(ThemeContext)` re-render
- [ ] `children` props are excluded from React's reconciliation pass
- [ ] Context providers run in a separate fiber root

> Because `children` is passed in as a prop from above `ThemeProvider`, intermediate components between `ThemeProvider` and the actual `useContext` consumers skip re-rendering completely.

## Q6
topic: Refs

What happens if you attach a callback ref inline (`ref={(el) => { ... }}`) on every render in React 18?

- [ ] React caches the first callback ref and ignores subsequent inline functions
- [x] React calls the old callback ref with `null` and then calls the new callback ref with the DOM node on every re-render
- [ ] React throws a warning if a callback ref is not wrapped in `useCallback`
- [ ] The DOM element unmounts and remounts on every render

> Because a new inline function reference differs from the previous render's ref function, React detaches the old ref (`el = null`) and attaches the new one (`el = node`) on every commit unless wrapped in `useCallback`.

## Q7
topic: Reconciliation

What happens when a component returns an array of elements directly without a fragment (`return [<Li key="a" />, <Li key="b" />]`)?

- [ ] JSX throws a syntax error because components must have a single root element
- [x] React renders both elements as siblings in the parent DOM node, requiring valid `key` props on each array item
- [ ] React wraps the array in an implicit `<div>` container
- [ ] Only the first element in the array is mounted

> React components can return arrays of elements directly; React reconciles them just like a Fragment, emitting a `key` warning if any element lacks a `key`.

## Q8
topic: Events

In React, what is the difference between `onFocus` / `onBlur` and native DOM `focus` / `blur` events?

- [ ] Native `focus` bubbles while React's `onFocus` does not
- [x] React's `onFocus` and `onBlur` bubble up the React component tree (using `focusin`/`focusout` under the hood), whereas native `focus`/`blur` do not bubble
- [ ] React's `onFocus` only fires on `<input>` and `<button>` elements
- [ ] Native `focus` triggers a synchronous React render; `onFocus` is batched

> React maps `onFocus` and `onBlur` to bubbling events so parent containers (like form field wrappers) can detect focus changes inside nested inputs via `e.currentTarget.contains(e.relatedTarget)`.

## Q9
topic: TypeScript

What is the difference between `JSX.IntrinsicElements` and `React.ComponentProps<'div'>`?

- [ ] `JSX.IntrinsicElements` only includes custom web components
- [x] Both describe native HTML/SVG element props, with `ComponentProps<'div'>` serving as the standard public helper that resolves `JSX.IntrinsicElements['div']`
- [ ] `ComponentProps<'div'>` excludes `aria-*` and `data-*` attributes
- [ ] `JSX.IntrinsicElements` includes React's `key` prop while `ComponentProps` does not

> `React.ComponentProps<'div'>` is the idiomatic utility type in `@types/react` for extracting attributes of built-in elements without relying on the global `JSX` namespace directly.

## Q10
topic: Hooks

When does `useInsertionEffect` run, and what is its intended use case?

- [ ] After `useEffect`, for analytics beacons
- [x] Synchronously before any DOM mutations or `useLayoutEffect`, specifically for CSS-in-JS libraries injecting `<style>` tags before layout reads
- [ ] During server-side rendering, for injecting `<meta>` tags
- [ ] Inside `StrictMode` only, for detecting memory leaks

> `useInsertionEffect` fires before DOM mutations so CSS-in-JS libraries can insert dynamic stylesheet rules before `useLayoutEffect` triggers expensive browser layout recalculations.

## Q11
topic: React 19

What happens if you call `use(Context)` after an early `return` statement in React 19?

```tsx
function Badge({ show }: { show: boolean }) {
  if (!show) return null;
  const theme = use(ThemeContext);
  return <span className={theme}>New</span>;
}
```

- [ ] React throws a Rules of Hooks error because `use` is called conditionally
- [x] It works cleanly without error because `use()` can be called after early returns and inside conditionals
- [ ] `theme` always evaluates to the Context's `defaultValue`
- [ ] `Badge` loses its ability to re-render when `ThemeContext` updates

> Unlike `useContext`, React 19's `use(Context)` does not rely on fixed hook call-index ordering, so calling it after early returns or inside `if` blocks is valid and still subscribes to context updates.

## Q12
topic: Hydration

What does `hydrateRoot`'s `onRecoverableError` option report?

- [ ] Fatal syntax errors that prevented the JavaScript bundle from parsing
- [x] Errors where React encountered a hydration mismatch or render error, recovered by falling back to client rendering, and completed mounting
- [ ] Network errors from `fetch()` calls inside `useEffect`
- [ ] Warnings about missing `key` props in lists

> When a hydration mismatch occurs, React recovers by discarding the mismatched server DOM subtree and re-rendering it on the client, notifying `onRecoverableError` so monitoring tools can log the mismatch.
