"use client";

import React, { createContext, useContext, useReducer } from "react";
import { AuthAction, AuthState, User } from "@/types/auth";
import { authReducer, initialAuthState } from "@/context/authReducer";

export interface AuthContextValue {
  state: AuthState;
  dispatch: React.Dispatch<AuthAction>;
  loginSuccess: (user: User, token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export interface AuthProviderProps {
  children: React.ReactNode;
}

/**
 * Global authentication provider wrapping the application in a Client Component
 * and managing session state via useReducer.
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const [state, dispatch] = useReducer(authReducer, initialAuthState);

  const loginSuccess = (user: User, token: string) => {
    dispatch({
      type: "LOGIN_SUCCESS",
      payload: { user, token },
    });
  };

  const logout = () => {
    dispatch({ type: "LOGOUT" });
  };

  return (
    <AuthContext.Provider value={{ state, dispatch, loginSuccess, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Custom hook to consume AuthContext safely inside Client Components.
 */
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
