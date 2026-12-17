# MarketLens

**MarketLens** is a product catalog and inventory management web application built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, consuming the public [DummyJSON API](https://dummyjson.com). It is designed for shoppers browsing products and store managers who need to inspect, update, and remove catalog items after authenticating.

---

## Features & Architecture

- **Product Catalog (`/`)**: Implemented as a **Server Component** (`src/app/page.tsx`) with **Incremental Static Regeneration (ISR)** (`revalidate = 60`), fetching the initial 30 products from `GET /products?limit=30` and passing them to an interactive Client Component (`ProductsListClient`).
- **Client Filtering, Search & Memoization**: Uses `useState`, `useEffect` (with `AbortController` cleanup), and `useMemo` to filter products by category, price range, and title search, plus optional sorting.
- **Authentication (`/login`)**: Client Component form (`LoginForm`) authenticating against `POST /auth/login` using DummyJSON demo credentials (`emilys` / `emilyspass`). Global session state (`isAuthenticated`, `user`, `token`) is managed via `useReducer` inside `AuthContext` / `AuthProvider` and consumed across components with `useContext`.
- **Mandatory Logout Redirect**: Clicking **Logout** in the `Header` dispatches `LOGOUT` to clear session state and redirects immediately to `/login` via `useRouter()`.
- **Product Detail (`/products/[id]`)**: Server Component (`src/app/products/[id]/page.tsx`) fetching `GET /products/:id` with a Suspense loading skeleton (`loading.tsx`). Unauthenticated users see a read-only view, while authenticated users unlock simulated `PUT /products/:id` editing (`ProductEditForm`) and `DELETE /products/:id` removal with redirect to `/`.

> **Note on DummyJSON mutations:** `POST`, `PUT`, and `DELETE` endpoints in DummyJSON are simulated—they return valid mock responses without persisting changes on the remote server, so UI updates are reflected locally in React state.

---

## Running Locally

### Prerequisites

- **Node.js** `>= 20.9.0` (LTS recommended)
- **npm** `>= 10.0.0`

### Installation & Setup

1. Clone the repository and enter the project directory:
   ```bash
   git clone https://github.com/DecotDev/MarketLens.git
   cd MarketLens/market-lens
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables by copying `.env.example` into `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Ensure `.env.local` contains:
   ```env
   NEXT_PUBLIC_API_URL=[https://dummyjson.com](https://dummyjson.com)
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Demo Video (5–10 Minutes)

- **Video Link:** `[Insert YouTube / Google Drive / Loom link here before final submission]`

The walkthrough video demonstrates:
1. Repository cloning, dependency installation, and `.env.local` setup.
2. `/login` flow with both invalid credentials and valid DummyJSON credentials (`emilys` / `emilyspass`), plus header logout redirection to `/login`.
3. `/` catalog initial ISR server load (`GET /products?limit=30`), category/price filtering, title search (`useMemo`), and authenticated item deletion.
4. `/products/[id]` read-only view when signed out vs. edit (`PUT`) and delete (`DELETE`) controls when signed in.
5. Technical overview of Server Components vs. Client Components and React hooks (`useState`, `useEffect`, `useContext`, `useReducer`, `useMemo`).

---

## AI Usage

- **Tools used:**
  - **Google NotebookLM:** Used to organize lecture notes, session transcripts, and assignment requirements into structured checklists before implementing each module.
  - **ChatGPT & Gemini:** Used as support assistants for code refactoring, TypeScript type refinements, Tailwind CSS visual adjustments, and drafting this documentation.
- **How AI was applied:**
  - Refactoring repetitive filtering and API fetching logic into clean modular helpers (`src/utils/productFilters.ts` and `src/services/`).
  - Improving UI responsiveness and visual consistency across the catalog, login form, and product detail views.
  - Refining edge-case handling (such as `AbortController` cleanup in `useEffect`) and structuring the `README.md` sections.
- **Review & adaptation:**
  - Every suggestion and refactored snippet was reviewed line by line, adapted to fit the project's modular architecture, validated against TypeScript (`npx tsc --noEmit`) and ESLint (`npm run lint`), and tested manually in the browser across authenticated and unauthenticated flows.
