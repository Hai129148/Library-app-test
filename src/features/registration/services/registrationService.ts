import { dataverseServices } from '../../../shared/api/dataverse';
import type { InternalUser } from '../../../entities/user';
import type { RegistrationFormValues } from '../types';

export async function registerPatron(
  values: RegistrationFormValues,
): Promise<InternalUser> {
  void values;
  void dataverseServices.appCredentials;
  throw new Error('registrationService.registerPatron is not implemented yet.');
}
