"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

/**
 * Sticky glassmorphic navigation header with brand identity, active route links,
 * authenticated user badge, and mandatory logout redirect to /login.
 */
export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { state, logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-8">
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-sm font-bold text-white shadow-sm transition group-hover:scale-105">
              ML
            </span>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Market<span className="text-indigo-600">Lens</span>
            </span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="flex items-center gap-1.5 text-sm"
          >
            <Link
              href="/"
              className={`rounded-lg px-3 py-1.5 font-medium transition ${
                pathname === "/"
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              Catalog
            </Link>
            {!state.isAuthenticated && (
              <Link
                href="/login"
                className={`rounded-lg px-3 py-1.5 font-medium transition ${
                  pathname === "/login"
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                Login
              </Link>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-3 text-sm">
          {state.isAuthenticated && state.user ? (
            <>
              <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 py-1 pr-3 pl-1.5 sm:flex">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-xs font-semibold text-white">
                  {state.user.firstName.charAt(0)}
                </span>
                <span className="text-xs font-medium text-slate-700">
                  {state.user.firstName} {state.user.lastName}
                </span>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="cursor-pointer rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-slate-800"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-indigo-500"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
