# 02 · Context API

Shared state without prop drilling, using React's built-in Context API.

## What it covers

| Topic | Where |
|---|---|
| Typed context with `createContext`, a provider and a `useTodo()` hook | `src/components/Todo_Context/Todo_Context.ts` |
| Todo app: add, edit, complete and delete todos from any component | `src/App.tsx`, `components/Todo_Context/components/` |
| Saving todos to `localStorage` with `useEffect` | `src/App.tsx` |
| Login and profile example: one component sets the user, another reads it | `src/components/inputContext/` |

## Tech

React 19 · TypeScript · Vite · Tailwind CSS

## Run it

```bash
npm install
npm run dev     # start the dev server
npm run build   # type-check and build for production
```
