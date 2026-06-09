export const UserRoles = {
  Librarian: 300000000,
  Patron: 300000001,
} as const;

export type UserRole = (typeof UserRoles)[keyof typeof UserRoles];

export interface InternalUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  isActive: boolean;
}

export interface AuthenticatedSession {
  user: InternalUser;
  authenticatedAt: string;
}
