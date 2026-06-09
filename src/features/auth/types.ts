import type { AuthenticatedSession } from '../../entities/user';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthState {
  session?: AuthenticatedSession;
  isAuthenticated: boolean;
}
