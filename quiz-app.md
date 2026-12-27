# Quiz App: Decisions and Flow

A local, single-user app for taking timed MCQ tests written in Markdown, with history stored in the Git repo.

[Wireframe](https://claude.ai/artifact/RpAQYNCfUmLAhNqHLACYDt) (private to its owner unless shared)

**Status:** ✅ agreed · 🟡 proposed, not yet confirmed

## Decisions

| Area | Decision | Why | Status |
|---|---|---|---|
| Stack | Vite, React, TypeScript, yarn | Usual setup | ✅ |
| Theme | Dark by default, colors in CSS variables | A light theme can be added without editing components | ✅ |
| Screens | Library, Take quiz, Results, History | One job per screen | ✅ |
| Test screen | No navigation, scores or answers | No distractions | ✅ |
| Navigation | One top bar (Library, History) with the current page highlighted, using `NavLink` | Shows where you are | ✅ |
| Answer review | Accordion | Scan all, open only what is needed | ✅ |
| Tech filter | Library and History filter by the quiz's `tech`; topics only feed weak topics | A quiz has one tech but many topics | ✅ |
| History filter | Dropdown (shadcn `Select`) | Stays compact and matches the app's style | ✅ |
| Score chart | Area chart of full attempts, with a 70% pass line and status-colored points | Shows progress against the target | ✅ |
| Quiz loading | `import.meta.glob`, no Import button | Edits reload by themselves in `yarn dev` | ✅ |
| UI components | shadcn on Base UI, Recharts for charts | Use `multiple` and `render`, not Radix's `type` and `asChild` | ✅ |
| Quiz layout | Previous and Next under the options, grid and Submit in the footer, page scrolls | A pinned scroll area was tried and dropped | ✅ |
| Width | `max-w-3xl`, wider on large screens | Readable lines without feeling narrow | 🟡 |
| Result status | Pass ≥ 70%, borderline 50–69%, fail below 50%, practice separate | Scan results by color and label | 🟡 |
| Quiz source | Markdown files in the repo | Easy to write and version | ✅ |
| History storage | One JSON file per attempt | No backend or database, very few Git conflicts | ✅ |
| Saving attempts | Small Vite dev server plugin | Works in any browser with `yarn dev` | ✅ |
| Quiz format | One file per test, including answers | Easier to parse | ✅ |
| Retry wrong answers | Untimed practice, not scored | Memory would inflate the score | 🟡 |
| Full retake | All questions, shuffled options, marked as retake | Still a full assessment | 🟡 |

### Rejected

| Option | Reason |
|---|---|
| Committed SQLite file | Git can't merge it |
| Hosted database or separate backend | More than a single user needs |
| `localStorage` only for history | Doesn't sync through Git |

## Flow

```mermaid
flowchart LR
  L[Library] -->|Start| Q[Take quiz]
  L -->|History| H[History]
  Q -->|Submit or time up| R[Results]
  Q -->|Exit, confirmed| L
  R -->|Practice wrong or retake| Q
  R -->|Done| L
  R -->|History| H
  H -->|Select attempt| R
  H -->|Library| L
```

## Screens

| Screen | Route | Shows | Actions |
|---|---|---|---|
| Library | `/` | Tests, question count, time limit, first and best score, import errors | Start, Resume, History |
| Take quiz | `/quiz/:quizId` | Timer, question, options, question grid | Previous, Next, Clear, Mark, Next unanswered, Exit, Submit |
| Results | `/results/:id` | Score, time used, change since last, review | Filter, Expand all, Practice wrong, Retake, Done |
| History | `/history` | Summary tiles, score trend, past attempts, accuracy by topic | Filter by test, open an attempt |

## Test rules

- Submit and Exit ask for confirmation. Exit doesn't save the attempt.
- The test submits automatically when time runs out.
- Browser Back asks before leaving. Leaving keeps the session, and the timer keeps running.
- Library shows Resume while a test is running; other tests can't be started.
- Forward or Resume restores the same session. If time has run out, it submits and shows Results.
- Blocking Back needs `useBlocker`, so use `createBrowserRouter`.
- Each answer is autosaved. Save the end time so a refresh keeps the correct time left.
- Unanswered questions show as "Skipped" in Results.
- Clear selection removes an answer. Questions can be marked for review.
- A numbered grid shows answered, unanswered, current and marked questions, and jumps to any of them. Next unanswered skips to the next gap.
- The review shows the question, code, all options, your answer, the correct answer and why.
- The timer turns amber at 3 minutes and red at 1 minute.
- Keys: `1`–`4` answer, `←` `→` move, `M` mark.

## Data

```
quizzes/
  tests/      one .md file per test
  attempts/   one .json file per attempt
plugins/
  attempts.ts (GET and POST /api/attempts)
```

Types live in `src/types/` and are the single source of truth. An attempt stores only what happened (answers, mode, times); scores, retakes and weak topics are derived.

- Scores and trends use `mode: 'full'` only. The first attempt is the truest assessment.
- Saving needs `yarn dev`; it won't work on a static host.
- Answers are visible in the source files and DevTools.

## Creating quizzes with any AI

1. Copy the prompt below into any AI assistant and fill in the `[brackets]`.
2. Save the result as `quizzes/tests/[tech]-test-[n].md`. Use a new filename: the name is the quiz ID, and history depends on it.
3. Run `yarn dev` and check the Library for import errors.
4. To edit a quiz you've already taken, save it under a new filename, or old scores may change.

````text
Create a multiple-choice quiz about [TECH] (focus: [TOPICS]) at [LEVEL] level.
12 questions, 15 minutes. Do not repeat these: [TOPICS OR QUESTIONS TO AVOID]

Reply with only the file contents, in exactly this format:

---
title: "[TECH] Test [N]"
tech: [TECH]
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

> `&&` returns `0`, and React renders numbers.

Format rules:
- Start with the --- block. minutes is a plain number.
- tech is one name, spelled the same in every quiz: React, JavaScript or TypeScript.
- Each question starts with "## Q<number>".
- "topic:" comes first, then the question text. Use a few consistent topic names.
- Code blocks start at the beginning of the line with ```.
- Do not use "## " inside question text.
- 4 options, each on ONE line, as "- [ ] " or "- [x] " (lowercase x).
- Exactly one option per question is [x].
- After the options, write the explanation on lines starting with ">".

Quality rules:
- One clearly correct answer; wrong options must be plausible.
- Test understanding and code behavior, not trivia.
- Keep options similar in length, and vary the position of the correct one.
- State the library version when the answer depends on it.
- Keep explanations to 1 or 2 sentences.
- Check every code example and answer before replying.
````

### Check before using

| Check | Why |
|---|---|
| Answers are correct | AI can be confidently wrong, especially about code output |
| No repeated questions | Repeats inflate your score |
| File isn't wrapped in an extra code fence | The import fails with "Missing frontmatter" |

Reviewing answers shows you the test in advance. To avoid that, ask a second AI to verify the file instead of reading it yourself.

## React patterns

| Pattern | Use in this app |
|---|---|
| Controlled components | The History filter value lives in the URL |
| Discriminated unions | A practice session can't have a timer |
| Layout routes | Navigation wraps every screen except the test |
| Custom hooks | `useAttempts()` hides how history is stored |
| Lifted state | The review list owns which accordion rows are open |
| Derived state | Compute score and weak topics from attempts |

## Not built yet

| Item | Detail |
|---|---|
| Only Start creates a session | Opening `/quiz/:quizId` directly still starts a new attempt |
| Shuffled options on retake | Options keep their file order |

## Wireframe limits

The wireframe uses sample data and isn't kept in step with every code change. Its timer doesn't run, and it still shows Import, Export and "Retry wrong only".
