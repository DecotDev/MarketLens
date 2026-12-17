"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { loginUser } from "@/services/auth.api";

/**
 * Controlled login form component managing credentials, loading, and error states
 * via useState, authenticating against DummyJSON POST /auth/login, and storing
 * the user + accessToken in global AuthContext.
 */
export function LoginForm() {
  const router = useRouter();
  const { state, loginSuccess } = useAuth();

  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFillDemoCredentials = () => {
    setUsername("emilys");
    setPassword("emilyspass");
    setError(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!username.trim() || !password.trim()) {
      setError("Please enter both username and password.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await loginUser(username, password);
      // Save authenticated user and accessToken via AuthReducer (LOGIN_SUCCESS)
      loginSuccess(response, response.accessToken);
      router.push("/");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Authentication failed. Please check your credentials.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (state.isAuthenticated && state.user) {
    return (
      <div className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-6 text-center shadow-xs">
        <h2 className="text-lg font-semibold text-slate-900">
          You are already signed in
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Logged in as{" "}
          <strong className="font-semibold text-slate-900">
            {state.user.firstName} {state.user.lastName}
          </strong>{" "}
          (@{state.user.username}).
        </p>
        <Link
          href="/"
          className="mt-5 inline-block rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
        >
          Back to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Sign in to MarketLens
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Use your DummyJSON credentials to unlock product editing and deletion.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label
            htmlFor="username"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700"
          >
            Username
          </label>
          <input
            id="username"
            name="username"
            type="text"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="emilys"
            disabled={loading}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none disabled:opacity-60"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700"
          >
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="emilyspass"
            disabled={loading}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none disabled:opacity-60"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full cursor-pointer rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <div className="mt-6 rounded-lg border border-slate-100 bg-slate-50 p-3.5 text-xs text-slate-600">
        <div className="flex items-center justify-between gap-2">
          <span>
            Demo account: <strong className="text-slate-900">emilys</strong> /{" "}
            <strong className="text-slate-900">emilyspass</strong>
          </span>
          <button
            type="button"
            onClick={handleFillDemoCredentials}
            className="cursor-pointer font-semibold text-indigo-600 hover:text-indigo-500"
          >
            Fill credentials
          </button>
        </div>
      </div>
    </div>
  );
}
