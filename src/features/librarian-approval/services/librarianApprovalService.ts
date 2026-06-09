import { dataverseServices } from '../../../shared/api/dataverse';
import type { ApprovalInput, RejectionInput } from '../types';

export async function approveBorrowRequest(input: ApprovalInput): Promise<void> {
  void input;
  void dataverseServices.bookCopies;
  void dataverseServices.borrowRecords;
  throw new Error(
    'librarianApprovalService.approveBorrowRequest is not implemented yet.',
  );
}

export async function rejectBorrowRequest(input: RejectionInput): Promise<void> {
  void input;
  void dataverseServices.borrowRecords;
  throw new Error(
    'librarianApprovalService.rejectBorrowRequest is not implemented yet.',
  );
}
