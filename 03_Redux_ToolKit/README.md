# 03 · Redux Toolkit

A todo app with global state managed by Redux Toolkit.

## What it covers

| Topic | Where |
|---|---|
| A slice with `createSlice` and typed reducers (`addTodo`, `updateTodo`, `deleteTodo`) | `src/todoSlice.ts` |
| Store setup with `configureStore`, plus `RootState` and `AppDispatch` types | `src/app/store.ts` |
| Providing the store to the app with `<Provider>` | `src/main.tsx` |
| Reading state with `useSelector` and updating it with `useDispatch` | `src/components/Todos.tsx`, `AddTodo.tsx` |
| Unique IDs with `nanoid` | `src/todoSlice.ts` |

## Tech

React 19 · TypeScript · Vite · Redux Toolkit · React Redux · Tailwind CSS

## Run it

```bash
npm install
npm run dev     # start the dev server
npm run build   # type-check and build for production
```
