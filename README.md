# Event Management App

A beginner-to-intermediate level **React + TypeScript** single-page application for managing personal events. Built with React Router DOM, cookie-based authentication, and LocalStorage as the data layer — no backend, no external UI libraries.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Features](#features)
- [Authentication](#authentication)
- [Routing](#routing)
- [Pages](#pages)
- [Components](#components)
- [Utilities](#utilities)
- [Types](#types)
- [Data Storage](#data-storage)
- [Styling](#styling)

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI library |
| TypeScript 5 (strict mode) | Type safety |
| React Router DOM v6 | Client-side routing |
| LocalStorage | Persistent data store (users, events) |
| Cookies (`document.cookie`) | Session token storage |
| Vite | Dev server and build tool |
| Plain CSS | Styling (no frameworks) |

**Not used:** Redux, Context API, Axios, MUI, Bootstrap, Tailwind, any backend.

---

## Project Structure

```
event-management-app/
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── types/
    │   └── index.ts
    ├── utils/
    │   ├── auth.ts
    │   ├── storage.ts
    │   └── paginate.ts
    ├── components/
    │   ├── ProtectedRoute.tsx
    │   ├── EventForm.tsx
    │   └── Layout/
    │       ├── Layout.tsx
    │       ├── Header.tsx
    │       ├── Sidebar.tsx
    │       └── Footer.tsx
    └── pages/
        ├── Login.tsx
        ├── Signup.tsx
        ├── Home.tsx
        ├── Events.tsx
        └── Users.tsx
```

---

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm 9 or later

### Installation

```bash
# 1. Navigate to the project directory
cd event-management-app

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open `http://localhost:5173` in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## Features

- User signup and login with LocalStorage persistence
- Cookie-based session authentication
- Protected routes — unauthenticated users are redirected to `/login`
- Users already logged in are redirected away from `/login` and `/signup`
- Create, edit, and delete personal events
- Dashboard showing upcoming and completed events
- Users table with event statistics and client-side pagination
- Logout clears the session cookie and redirects to login

---

## Authentication

### Signup (`/signup`)

- User fills in name, email, and password
- Checks LocalStorage for duplicate email before saving
- New user is saved to `localStorage["users"]` as a `User` object with a `crypto.randomUUID()` id
- On success, redirects to `/login` after a short delay

### Login (`/login`)

- Finds a matching user in `localStorage["users"]` by email + password
- On match, writes `token=<userId>` to `document.cookie` via `setToken()`
- Redirects to `/home`
- Shows an error message if credentials are invalid

### Logout

- Clears the cookie by setting its expiry to a past date
- Implemented in `utils/auth.ts → logout()`
- Triggered from the Sidebar "Logout" button
- Redirects to `/login`

### Cookie Format

```
token=<userId>; path=/
```

The `token` cookie stores the logged-in user's `id`. It is session-scoped (no explicit `expires` or `max-age`), so it persists until the browser session ends or the user logs out.

---

## Routing

Defined in `src/App.tsx` using React Router DOM v6.

| Path | Component | Protected |
|---|---|---|
| `/` | Redirects to `/login` | No |
| `/login` | `Login` | No |
| `/signup` | `Signup` | No |
| `/home` | `Home` | Yes |
| `/events` | `Events` | Yes |
| `/users` | `Users` | Yes |
| `*` (catch-all) | Redirects to `/login` | No |

### ProtectedRoute (`src/components/ProtectedRoute.tsx`)

Wraps any route that requires authentication. Reads the `token` cookie via `getToken()`. If no token is found, renders `<Navigate to="/login" replace />`. Otherwise renders the child component.

```tsx
<Route
  path="/home"
  element={
    <ProtectedRoute>
      <Home />
    </ProtectedRoute>
  }
/>
```

---

## Pages

### Login (`src/pages/Login.tsx`)

- Controlled form with email and password fields
- Runs `useEffect` on mount — if a valid token cookie already exists, redirects to `/home`
- Calls `getUsers()`, finds matching user, calls `setToken(user.id)` on success
- Displays inline error message on failure

### Signup (`src/pages/Signup.tsx`)

- Controlled form with name, email, and password fields
- Validates email uniqueness against existing users
- Creates a new `User` object with `crypto.randomUUID()`
- Calls `saveUsers()` to persist the new user
- Shows a success message, then redirects to `/login` after 1.5 seconds

### Home (`src/pages/Home.tsx`)

- Reads the current user's id from the token cookie
- Fetches all events from LocalStorage, filters by `createdBy === userId`
- Splits events into two lists using today's ISO date string as the threshold:
  - **Upcoming:** `event.date > today`
  - **Completed:** `event.date <= today`
- Renders a stats bar (total / upcoming / completed counts) and two side-by-side card lists

### Events (`src/pages/Events.tsx`)

- Loads user's events into local component state on mount
- **Create:** Opens `EventForm` in create mode; on submit, generates a new `Event` with `crypto.randomUUID()` and saves it
- **Edit:** Opens `EventForm` pre-filled with the selected event's data; on submit, updates the matching entry in LocalStorage
- **Delete:** Shows a `window.confirm` dialog; removes the event from LocalStorage and updates state
- Renders events in a table with Title, Description, Date, and Actions columns
- `EventForm` is conditionally rendered (mounted/unmounted) based on the `showForm` flag

### Users (`src/pages/Users.tsx`)

- Loads all users and all events from LocalStorage
- Computes per-user stats by filtering events on `event.createdBy === user.id`
- Passes the full `UserRow[]` array into `paginate()` for client-side slicing
- Page size can be changed via a dropdown (5 / 10 / 20); changing it resets to page 1
- Renders page number buttons, Previous/Next controls, and a result count label

---

## Components

### Layout (`src/components/Layout/Layout.tsx`)

Wraps all authenticated pages. Renders:

```
┌─────────────────────────────────┐
│             Header              │
├──────────┬──────────────────────┤
│          │                      │
│ Sidebar  │    Main Content      │
│          │    (children)        │
├──────────┴──────────────────────┤
│             Footer              │
└─────────────────────────────────┘
```

Built with CSS flexbox: `.app-container` is `flex-direction: column`, `.main-container` is `flex-direction: row`.

### Header (`src/components/Layout/Header.tsx`)

- Displays the app name "Event Manager" on the left
- Looks up the current user by token and displays "Welcome, `<name>`" on the right

### Sidebar (`src/components/Layout/Sidebar.tsx`)

- Uses React Router DOM's `<NavLink>` which automatically adds the `active` class to the current route link
- Contains links to Home, Events, Users
- Contains a "Logout" button that calls `logout()` and navigates to `/login`

### Footer (`src/components/Layout/Footer.tsx`)

- Static footer with a dynamic copyright year using `new Date().getFullYear()`

### ProtectedRoute (`src/components/ProtectedRoute.tsx`)

See [Routing](#routing) above.

### EventForm (`src/components/EventForm.tsx`)

A reusable controlled form component used by the Events page.

**Props:**

| Prop | Type | Description |
|---|---|---|
| `existingEvent` | `Event \| undefined` | If provided, form runs in Edit mode |
| `onSubmit` | `(data: EventFormData) => void` | Called with `{ title, description, date }` on submit |
| `onCancel` | `() => void` | Called when the Cancel button is clicked |

**Behavior:**
- Uses `useState` for each field
- `useEffect` watches `existingEvent` — populates fields when editing, clears them for create mode
- Renders "Create New Event" or "Edit Event" heading based on mode
- The parent component is responsible for generating the `id` and `createdBy` fields

---

## Utilities

### `src/utils/storage.ts`

Thin wrappers around `localStorage` for typed reads and writes.

```ts
getUsers(): User[]
saveUsers(users: User[]): void

getEvents(): Event[]
saveEvents(events: Event[]): void
```

All read functions return an empty array if the key does not exist. All write functions serialise with `JSON.stringify`.

### `src/utils/auth.ts`

Cookie helpers for session management.

```ts
getToken(): string | null   // Reads the "token" cookie value
setToken(userId: string): void  // Writes token=<userId>; path=/
logout(): void              // Expires the token cookie immediately
```

`getToken()` splits `document.cookie` on `;`, trims whitespace, and splits on `=` to find the `token` key.

### `src/utils/paginate.ts`

A generic, reusable pagination utility.

```ts
paginate<T>(items: T[], page: number, pageSize: number): PaginationResult<T>
```

**Logic:**
1. Guards against `pageSize <= 0` by defaulting to 5
2. Calculates `totalPages = Math.ceil(totalItems / pageSize)`
3. Clamps `currentPage` to `[1, totalPages]` to prevent out-of-range pages
4. Slices `items` to return only the current page's data

**Returns** a `PaginationResult<T>` object — see [Types](#types).

---

## Types

Defined in `src/types/index.ts`. Strictly typed — no `any` anywhere in the project.

```ts
interface User {
  id: string;
  name: string;
  email: string;
  password: string;
}

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;       // ISO date string: "YYYY-MM-DD"
  createdBy: string;  // User.id
}

interface EventFormData {
  title: string;
  description: string;
  date: string;
}

interface PaginationResult<T> {
  data: T[];
  totalPages: number;
  currentPage: number;
  totalItems: number;
}
```

---

## Data Storage

All data lives in the browser's `localStorage`.

### `localStorage["users"]`

Array of `User` objects. Written by `saveUsers()`, read by `getUsers()`.

```json
[
  {
    "id": "a1b2c3d4-...",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "password": "secret123"
  }
]
```

### `localStorage["events"]`

Array of `Event` objects. Written by `saveEvents()`, read by `getEvents()`.

```json
[
  {
    "id": "e5f6g7h8-...",
    "title": "Team Meeting",
    "description": "Quarterly sync",
    "date": "2026-04-15",
    "createdBy": "a1b2c3d4-..."
  }
]
```

**Note:** Passwords are stored in plain text in LocalStorage for simplicity. This is intentional for this demo — do not use this pattern in production.

---

## Styling

All styles live in `src/index.css`. No CSS framework is used.

### Layout technique

- `.app-container` — `display: flex; flex-direction: column; min-height: 100vh`
- `.main-container` — `display: flex; flex: 1` (row direction by default)
- `.sidebar` — fixed `width: 220px; flex-shrink: 0`
- `.content` — `flex: 1` (fills remaining width)

### Key class reference

| Class | Used in |
|---|---|
| `.auth-container` / `.auth-card` | Login, Signup pages |
| `.app-container`, `.main-container`, `.content` | Layout |
| `.header`, `.header-logo`, `.header-user` | Header |
| `.sidebar`, `.sidebar-nav`, `.logout-btn` | Sidebar |
| `.footer` | Footer |
| `.form-group`, `.form-actions`, `.event-form` | EventForm, Login, Signup |
| `.btn`, `.btn-primary`, `.btn-danger`, `.btn-sm`, etc. | All pages |
| `.table`, `.table-wrapper`, `.table-actions`, `.empty-cell` | Events, Users |
| `.pagination`, `.pagination-info`, `.pagination-controls` | Users |
| `.stats-bar`, `.stat-card`, `.home-sections`, `.home-section` | Home |
| `.event-list`, `.event-card`, `.event-date` | Home |
| `.badge`, `.badge-count`, `.badge-upcoming`, `.badge-completed` | Home, Users |
| `.error`, `.success` | Login, Signup |

### Responsive behaviour

The Home page dashboard switches from a two-column grid to a single column below `768px`:

```css
@media (max-width: 768px) {
  .home-sections {
    grid-template-columns: 1fr;
  }
}
```
