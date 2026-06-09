import { dataverseServices } from '../../../shared/api/dataverse';
import type { AuthenticatedSession } from '../../../entities/user';
import type { LoginCredentials } from '../types';

export async function authenticateWithPassword(
  credentials: LoginCredentials,
): Promise<AuthenticatedSession> {
  void credentials;
  void dataverseServices.appCredentials;
  throw new Error('authService.authenticateWithPassword is not implemented yet.');
}

export function restoreSession(): AuthenticatedSession | undefined {
  const rawSession = window.sessionStorage.getItem('lms.session');

  if (!rawSession) {
    return undefined;
  }

  return JSON.parse(rawSession) as AuthenticatedSession;
}
