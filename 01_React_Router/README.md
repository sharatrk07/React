# 01 · React Router and Hooks

A multi-page app built with React Router, plus small widgets for practising core React hooks.

## What it covers

| Topic | Where |
|---|---|
| Routing with `createBrowserRouter`, nested routes, a shared layout with `<Outlet />` | `src/main.tsx`, `components/Router/Routers.tsx` |
| Dynamic routes with `useParams` (`/:userid`) | `components/Router/Pages/User.tsx` |
| Route loaders with `useLoaderData` (GitHub profile from the GitHub API) | `components/Router/Pages/Github.tsx`, `GitInfoLoader.ts` |
| `NavLink` active styles, header and footer | `components/Router/Header.tsx`, `Footer.tsx` |
| `useState`: counter and background colour changer | `components/Counter/`, `components/Color.tsx` |
| `useCallback`, `useEffect`, `useRef`: password generator with copy to clipboard | `components/PasswordGenerator.tsx` |
| Custom hook that fetches live exchange rates | `components/currencyConverter/` |
| Reusable components with props | `components/Card/` |

## Pages

`/` Home · `/about` About · `/contact` Contact · `/github` GitHub profile · `/:userid` User page

## Tech

React 19 · TypeScript · Vite · React Router 6 · Bootstrap · Tailwind CSS · React Icons

## Run it

```bash
npm install
npm run dev     # start the dev server
npm run build   # type-check and build for production
```
