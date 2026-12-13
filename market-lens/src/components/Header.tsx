"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

/**
 * Top navigation bar showing catalog/login links, authenticated user info,
 * and a logout button that dispatches LOGOUT and redirects to /login.
 */
export function Header() {
  const router = useRouter();
  const { state, logout } = useAuth();

  const handleLogout = () => {
    // Clear user, token, and isAuthenticated in AuthReducer
    logout();
    // Redirect to /login as required by the specification
    router.push("/login");
  };

  return (
    <header className="border-b border-slate-200 bg-white shadow-xs">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-slate-900 transition hover:text-indigo-600"
          >
            MarketLens
          </Link>
          <nav
            aria-label="Main navigation"
            className="flex items-center gap-4 text-sm"
          >
            <Link
              href="/"
              className="font-medium text-slate-700 transition hover:text-indigo-600"
            >
              Catalog
            </Link>
            {!state.isAuthenticated && (
              <Link
                href="/login"
                className="font-medium text-slate-700 transition hover:text-indigo-600"
              >
                Login
              </Link>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-3 text-sm">
          {state.isAuthenticated && state.user ? (
            <>
              <span className="hidden text-slate-600 sm:inline">
                Signed in as{" "}
                <strong className="font-semibold text-slate-900">
                  {state.user.firstName} {state.user.lastName}
                </strong>
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="cursor-pointer rounded-md bg-slate-900 px-3.5 py-1.5 font-medium text-white transition hover:bg-slate-700"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-md bg-indigo-600 px-3.5 py-1.5 font-medium text-white transition hover:bg-indigo-500"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
