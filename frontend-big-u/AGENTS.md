## Formatage des tableaux

- Lors de l'écriture ou de la modification d'un tableau littéral d'au moins cinq éléments, placer chaque élément sur sa propre ligne, entre crochets sur des lignes séparées.
- Si Prettier regroupe ce tableau sur une ligne, laisser prettier avoir raison


## Non-negotiable coding principles

These defaults apply to domain and application logic. Framework-managed state (Vue/Pinia), platform resources, and lifecycle adapters are explicit exceptions; keep their mutation local and preserve their documented APIs.

### 1. Mutability

**Default: immutable.** Return new values instead of modifying inputs, and avoid shared mutable
state. Every "change" produces a **new** value.

- **Don't mutate in place:** no `array.push`, `array.splice`, `obj.foo = x`, `delete obj.foo`,
  and no reassigning class fields after construction.
- **Use** spread, `map`/`filter`/`reduce`, `toSorted`/`toSpliced`/`with`, and
  `readonly` / `ReadonlyArray` / `as const` in TypeScript so the compiler enforces it.
  `Object.freeze` is fine for small constant objects.

Mutation is allowed in performance-critical rendering code, where allocating per frame
would cause garbage-collection stutter:

- Animation loops (`requestAnimationFrame`, per-frame updates)
- 3D (Three.js objects, vertex/matrix buffers, scene graph nodes)
- Canvas (`ImageData`, pixel buffers, reused drawing context state)

Rules for the exception:

1. **Keep it local.** Confine mutation to the smallest scope (a function, class or module)
   and never expose mutable references to callers.
2. **Reuse, don't reallocate.** Pre-allocate objects and buffers and reuse them every frame.
3. **Justify it.** Add a short comment, e.g. `// Mutated in place: avoids per-frame allocation`.
4. **Only on a hot path.** Use it where it runs every frame or on large buffers, not for convenience.
   Everywhere else, go back to immutable updates.

```ts
// ❌ Don't
function addStroke(session, stroke) {
  session.strokes.push(stroke)
  return session
}

// ✅ Do
function addStroke(session: Session, stroke: Stroke): Session {
  return { ...session, strokes: [...session.strokes, stroke] }
}
```

### 2. Composition over classes

- Prefer plain objects/records + free functions that operate on them.
- Classes are acceptable only where the platform/framework requires them — treat these as thin adapters at the edges of the system, not as the place where logic lives. Keep their methods as thin pass-throughs to pure functions defined elsewhere.
- Build behavior by **composing small functions**, not by inheritance or shared mutable base
  classes. No class hierarchies, no `extends` for domain logic, no mixins

### 3. Simple, pure functions

- Prefer the simplest readable implementation. Keep short, single-use logic inline when extracting
  a function adds indirection without improving clarity, reuse, or testability.
- Default to **pure functions**: same input → same output, no side effects (no I/O, no mutation
  of arguments, no reliance on ambient/global mutable state).
- Push side effects (socket emits, DB writes, file/S3 uploads, `Date.now()`, `Math.random()`,
  timers) to the **edges** of the system — thin, explicitly-named functions/modules
  (`io.ts`, `persistence.ts`, event handlers) that call into pure "core" logic. The core
  (validation, reducers) must stay pure and
  independently testable without mocking network or DB.
- Keep functions small and single-purpose. If a function needs a comment to explain "and then
  it also does X", split it.
- Prefer explicit data in, data out over closures capturing mutable outer state.

### 4. Readability

- Descriptive names over comments explaining unclear names. Comments explain _why_, not _what_
  (the code already says what).
- Favor straightforward control flow over clever one-liners. Early returns over deep nesting.
- Consistent naming: `camelCase` for variables/functions, `PascalCase` for types/components,
  `SCREAMING_SNAKE_CASE` for real constants. Event names as lowercase, colon-namespaced
  strings (`stroke:start`, `session:reveal`), matching the events already defined in the project
  spec.
- Strong typing (TypeScript) everywhere; avoid `any`. Model domain concepts as explicit types
  (`Stroke`, `Session`, `Participant`, `SessionPhase`), not loosely-shaped objects.
- Prefer `readonly` / `ReadonlyArray<T>` in type signatures to make immutability checkable by the compiler, not just by convention.
- **Let the code breathe.** Read a function like a sequence of paragraphs:
  setup → validation → transformation → result. Separate each step with **one** blank line.
  - Add a blank line **after** a block (`if`, `for`, `try/catch`, `switch`) before moving on.
  - Add a blank line **before** the final `return` when the function is longer than 3–4 lines.
  - Add a blank line **before** a `return` that follows other statements in the same block
    (e.g. inside a `catch`).
  - Keep a declaration next to the line that immediately uses it: together they form one idea.
  - Never more than one consecutive blank line, and no blank line at the start or end of a block.
- **Readable guard clauses.** A guard clause may stay on one line if it is short
  (`if (!user) return null`). Use braces as soon as it exceeds the screen width or sits inside
  a loop.

```ts
// ❌ Dense block: the steps blur together
const data = parse(body)
if (!isValid(data)) return error(400)
const selection = toSelection(data)
save(selection)
return ok()

// ✅ Breathing: one idea per paragraph
const data = parse(body)
if (!isValid(data)) return error(400)

const selection = toSelection(data)
save(selection)

return ok()
```

## What to avoid

- Avoid unbounded global mutable singletons and caches without an invalidation strategy.
- Module-scoped resources are acceptable when required by the host or platform; give them explicit lifecycle or reset behavior where applicable.
- Classes with public mutable fields used as makeshift state containers.
- Mutating function arguments beyond their intended API.
- Silent `any`/type assertions to bypass immutability or shape mismatches — fix the type instead.
