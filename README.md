# MarketLens

**MarketLens** is a product catalog and inventory management web application built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, consuming the public [DummyJSON API](https://dummyjson.com) (no custom backend). It is designed for shoppers who want to browse, search, and filter products, and for store managers who need to inspect, update, and remove catalog items after authenticating.

---

## Features & Architecture

- **Product Catalog (`/`)**: Implemented as a **Server Component** (`src/app/page.tsx`) with **Incremental Static Regeneration (ISR)** (`revalidate = 60`), fetching the initial 30 products from `GET /products?limit=30` and passing them as props to the interactive Client Component (`ProductsListClient`).
- **Interactive Filtering, Search & Memoization**: Uses `useState`, `useEffect` (with `AbortController` cleanup), and `useMemo` to filter products by category, price range, and title search, plus optional sorting.
- **Authentication (`/login`)**: Client Component (`LoginForm`) authenticating against `POST /auth/login` using DummyJSON test credentials (`emilys` / `emilyspass`). Global session state (`isAuthenticated`, `user`, `token`) is managed with `useReducer` inside `AuthContext` / `AuthProvider` and consumed across components via `useContext`.
- **Mandatory Logout Redirect**: Clicking **Logout** in the `Header` dispatches `LOGOUT` to clear session state (`isAuthenticated`, `user`, `token`) and redirects immediately to `/login` via `useRouter()`.
- **Product Detail (`/products/[id]`)**: Server Component (`src/app/products/[id]/page.tsx`) fetching `GET /products/:id` with a Suspense loading skeleton (`loading.tsx`). Unauthenticated visitors see a read-only view, while authenticated users unlock simulated `PUT /products/:id` editing (`ProductEditForm`) and `DELETE /products/:id` removal with redirect to `/`.

> **Note on DummyJSON mutations:** `POST`, `PUT`, and `DELETE` endpoints in DummyJSON are simulated—they return valid mock responses without persisting changes on the remote server, so UI updates are reflected locally in React state.

### Rendering & Hooks Overview

| Area / Route | Component Type | Key API / Hooks |
| :--- | :--- | :--- |
| `/` (`src/app/page.tsx`) | Server Component + ISR (`60s`) | `GET /products?limit=30` |
| Catalog (`ProductsListClient`) | Client Component | `useState`, `useEffect`, `useMemo`, `useContext` |
| `/login` (`LoginForm`) | Client Component | `useState`, `useContext`, `POST /auth/login` |
| Global Auth (`AuthProvider`) | Client Component (`layout.tsx`) | `useReducer`, `AuthContext` |
| Navigation (`Header`) | Client Component | `useContext`, `useRouter()` (`LOGOUT` → `/login`) |
| `/products/[id]` (`src/app/products/[id]/page.tsx`) | Server Component | `GET /products/:id`, `loading.tsx` |
| Edit / Delete (`ProductDetailClient`, `ProductEditForm`) | Client Components | `useContext`, `useState`, `useEffect` (if needed), `PUT`/`DELETE /products/:id` |

---

## Running Locally

### Prerequisites

- **Node.js** `>= 20.9.0` (LTS recommended)
- **npm** `>= 10.0.0`

### Installation & Setup

1. Clone the repository and enter the project directory:
   ```bash
   git clone [https://github.com/DecotDev/MarketLens.git](https://github.com/DecotDev/MarketLens.git)
   cd MarketLens
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables by copying `.env.example` into `.env.local`:
   - **macOS / Linux / Git Bash / PowerShell:**
     ```bash
     cp .env.example .env.local
     ```
   - **Windows CMD:**
     ```cmd
     copy .env.example .env.local
     ```
   Make sure `.env.local` contains:
   ```env
   NEXT_PUBLIC_API_URL=[https://dummyjson.com](https://dummyjson.com)
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
```

### Demo Credentials (DummyJSON)

- **Username:** `emilys`
- **Password:** `emilyspass`

---

## Demo Video 

- **Video Link:** `[Insert YouTube / Google Drive / Loom link here before final submission]`

The walkthrough covers:
1. Cloning the repository, installing dependencies, and configuring `.env.local`.
2. `/login` flow with an invalid login attempt, a valid login (`emilys` / `emilyspass`), and header logout redirecting to `/login`.
3. `/` catalog initial ISR server load (`GET /products?limit=30`), category/price filtering, title search (`useMemo`), and authenticated item deletion from the list (if enabled).
4. `/products/[id]` read-only view when signed out vs. edit and delete controls when signed in.
5. Executing product editing (`PUT /products/:id`) and deletion (`DELETE /products/:id`), including post-action feedback and redirection.
6. Technical walkthrough: Server vs. Client Components, usage of `useState`, `useEffect`, `useContext`, `useReducer`, and `useMemo`, and `AuthContext` reducer actions + logout redirect.

---

## AI Usage

- **Tools used:**
  - **Google NotebookLM:** Used to organize lecture notes, session transcripts, and assignment requirements into structured checklists before implementing each module.
  - **ChatGPT & Gemini:** Used as support assistants for code refactoring, TypeScript type refinements, Tailwind CSS visual adjustments, and drafting this documentation.
- **Parts where AI was applied:**
  - Refactoring repetitive filtering and API fetching logic into clean modular helpers (`src/utils/productFilters.ts` and `src/services/`).
  - Improving UI responsiveness and visual consistency across the catalog, login form, and product detail views.
  - Refining edge-case handling (such as `AbortController` cleanup in `useEffect`), structuring and rewriting the `README.md` sections.
- **Review & adaptation:**
  - Every suggestion and refactored snippet was reviewed line by line, adapted to fit the project's modular architecture, validated with TypeScript (`npx tsc --noEmit`), ESLint (`npm run lint`), and a production build (`npm run build`), and tested manually in the browser across authenticated and unauthenticated flows.
