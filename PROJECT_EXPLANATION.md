# Club Events – project explanation (for the mini-defense)

**Subject:** a web app where students browse school-club events, sign up, register to events and manage their registrations.
**Stack:** React 19 + Vite, React Router 7, Tailwind CSS 4, react-hook-form + zod, json-server (fake REST API).

## Run it
```bash
npm install
npm run api   # terminal 1 -> http://localhost:3001
npm run dev   # terminal 2 -> http://localhost:5173
```

## Architecture (criterion: Architecture – 1 pt)
```
src/
  components/ui/       generic, reusable pieces (Button, Card, Badge, Input, Select, SearchBar, FavoriteButton, ProgressBar, Toast)
  components/events/   domain pieces (EventCard, CategoryFilter, RegistrationItem)
  components/layout/   Layout + Navbar (shared by every page through <Outlet/>)
  pages/               one file per route (EventsPage, EventDetailsPage, CreateEventPage, RegistrationsPage, SignUp, NotFoundPage)
  hooks/               custom hooks (useFetch, useLocalStorage, useDebounce)
  context/             global state (AuthContext, FavoritesContext, ToastContext)
  services/            ALL data access: http.js, eventService, registrationService, userService
  data/events.js       static lists (categories, clubs)
```
Rule to explain: **pages orchestrate, components display, hooks hold reusable logic, services talk to the API.** No component calls `fetch` directly.

## Reusable components, props, composition (3 pts)
- `Button` (variant, size, onClick, ...rest), `Badge` (variant), `Card` (className + children), `Input`/`Select` (label, error, ...rest so react-hook-form's `register` works).
- **Composition:** `EventCard` = `Card` + `Badge` + `FavoriteButton` + `Button`. `SearchBar` is an `Input` with an icon. In `EventDetailsPage`, `Section` wraps any `children`. `Layout` renders pages through `<Outlet/>`.
- `CategoryFilter` is reusable: it receives `categories`, `selected`, `onChange`.

## Parent <-> child communication (2 pts)
- **Parent -> child (props):** `EventsPage` passes `title`, `club`, `spotsLeft`... to `EventCard`; `selected` + `categories` to `CategoryFilter`.
- **Child -> parent (callbacks):** `onViewDetails` (EventCard), `onChange` (CategoryFilter, SearchBar), `onCancel` / `onView` (RegistrationItem), `onClose` (Toast). The child calls a function the parent gave it; the parent owns the state.

## Hooks (3 pts)
| Hook | Where | Why |
|---|---|---|
| `useState` | all pages | search text, category, busy flags |
| `useEffect` | `EventsPage` (autofocus), `useFetch`, `Toast` (auto-close timer) | side effects with cleanup |
| `useRef` | `EventsPage` -> `SearchBar` | focus the search field on load |
| `useMemo` | `EventsPage` filtered list, `RegistrationsPage` join | recompute only when inputs change |
| `useCallback` | `EventDetailsPage`, contexts | stable function identity (needed by `useFetch`) |
| `useContext` | `useAuth`, `useFavorites`, `useToast` | global state without prop drilling |
| **Custom** `useFetch` | pages | loading / error / data / `refetch`, cancels the request on unmount (AbortController) |
| **Custom** `useLocalStorage` | Auth + Favorites contexts | state kept after refresh |
| **Custom** `useDebounce` | `EventsPage` | search waits 250 ms after typing stops |

## React Router (2 pts)
Routes in `App.jsx`: `/` redirects to `/events`, `/events`, `/events/new`, `/events/:id` (dynamic param via `useParams`), `/registrations`, `/signup`, `*` -> 404. `NavLink` highlights the active page, `useNavigate` is used after form submit, `Layout` + `Outlet` is a nested route.
Note: `/events/new` is declared before `/events/:id` so "new" is not read as an id.

## Forms and validation (2 pts)
`SignUp` and `CreateEventPage` use **react-hook-form** + **zod** (`zodResolver`). Rules: title >= 3 chars, valid email, password >= 8, description >= 10, capacity >= 1, required selects/dates. Errors show under each field; the submit button is disabled while sending; API errors show a message.

## REST API (1 pt)
json-server serves `db.json` on port 3001 with `events`, `users`, `registrations`.
- **Read:** `GET /events`, `GET /events/:id`, `GET /registrations?userId=...`, `GET /users?email=...`
- **Write:** `POST /events` (create event), `POST /users` (sign up), `POST /registrations` (register), `PATCH /events/:id` (spotsLeft), `DELETE /registrations/:id` (cancel)
- Registering = POST registration + PATCH `spotsLeft - 1`; cancelling = PATCH `+ 1` + DELETE. The event is re-read first so a full event cannot be over-booked.

## UI / UX (2 pts)
Consistent design tokens in `index.css` (`@theme`), responsive grids (1 / 2 / 3 columns, stacked details on mobile, wrapping navbar), loading / error (with "Try again") / empty states, toast feedback, visible keyboard focus, `aria-*` attributes (pressed filters, live result count, progressbar), favorites that persist.

## Features at a glance
Search + category filter + "favorites only" -> event details with live spots -> sign up -> register / cancel -> "My registrations" page -> create an event -> favorites -> 404 page.

## Likely defense questions
1. **Why a `services` folder?** Components stay UI-only; changing the API URL or format touches one place.
2. **Why `useCallback` in `EventDetailsPage`?** `useFetch` re-runs when its `fetcher` changes; without `useCallback` a new function each render would loop.
3. **What does the cleanup in `useFetch` do?** Aborts the in-flight request so a stale answer never updates an unmounted/changed component.
4. **Why `useMemo` for the filter?** Avoid re-filtering on unrelated renders (e.g. toast appearing).
5. **Controlled vs uncontrolled?** Search is controlled (`useState`); forms are uncontrolled via react-hook-form's `register`.
6. **Why is the password not saved?** json-server is a demo API with no hashing; the password is validated but never stored. A real backend would hash it.
7. **Lifting state up?** `category` lives in `EventsPage`, `CategoryFilter` just reports clicks.
8. **Context vs props?** Auth, favorites and toasts are needed far from where they live (Navbar, cards, pages) -> context.
