import { AuthAction, AuthState } from "@/types/auth";

export const initialAuthState: AuthState = {
  isAuthenticated: false,
  user: null,
  token: null,
};

//Pure reducer managing global authentication state transitions.

export function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "LOGIN_SUCCESS":
      return {
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
      };
    case "LOGOUT":
      return {
        isAuthenticated: false,
        user: null,
        token: null,
      };
    default:
      return state;
  }
}
