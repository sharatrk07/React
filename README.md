# React Practice

Three small projects I built while learning modern React, each focused on one core topic: routing and hooks, the Context API, and Redux Toolkit. All three use React 19, TypeScript and Vite, and each one builds and runs on its own.

## Projects

| Project | What it shows | Stack |
|---|---|---|
| [01 · React Router and Hooks](01_React_Router) | Multi-page app with nested routes, dynamic routes and a route loader, plus hook-based widgets: counter, colour changer, password generator and currency converter | React Router 6, Bootstrap, React Icons |
| [02 · Context API](02_Context_API) | Todo app with shared state through a typed context, saved to `localStorage`, and a login/profile example | Context API, Tailwind CSS |
| [03 · Redux Toolkit](03_Redux_ToolKit) | Todo app with a Redux slice, store and typed `useSelector` / `useDispatch` | Redux Toolkit, React Redux, Tailwind CSS |

## Topics covered

Share of source code (`.ts`, `.tsx` and `.css` lines in `src/`) by topic:

| Topic | Share | Lines |
|---|---:|---:|
| Routing and pages (React Router) | 49% | 1,161 |
| Hooks and reusable components | 20% | 485 |
| Context API | 17% | 398 |
| Redux Toolkit | 14% | 333 |

## Run a project

```bash
cd 01_React_Router   # or 02_Context_API, 03_Redux_ToolKit
npm install
npm run dev
```

## Notes: Redux Toolkit basics

**Core ideas**

- **Store:** the single place that holds the app's state.
- **Action:** an object that describes what happened, such as `{ type: "todo/addTodo", payload: "Buy milk" }`.
- **Reducer:** a function that takes the current state and an action and returns the next state.
- **Slice:** one feature's state, reducers and actions defined together.
- **Middleware:** code that runs between dispatching an action and the reducer, used for logging, async work and similar tasks.

**React Redux hooks**

- `useSelector()` reads data from the store.
- `useDispatch()` sends actions to the store.

**Redux Toolkit APIs**

- `configureStore`: creates the store with sensible defaults, including Redux DevTools and thunk middleware.
- `createSlice`: generates action creators and a reducer from one object. You can write "mutating" code, because Immer keeps updates immutable.
- `createAsyncThunk`: handles async requests and dispatches `pending`, `fulfilled` and `rejected` actions automatically.
- `createSelector`: builds memoized selectors, so derived data is only recalculated when its inputs change.
- `createEntityAdapter`: provides ready-made reducers and selectors for normalized collections, such as lists of items stored by ID.
