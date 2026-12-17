"use client";

import { LoginForm } from "@/components/LoginForm";

/**
 * Client login route (/login) rendering the controlled authentication form.
 */
export default function LoginPage() {
  return (
    <div className="py-6">
      <LoginForm />
    </div>
  );
}
