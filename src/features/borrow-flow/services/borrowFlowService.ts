import { dataverseServices } from '../../../shared/api/dataverse';
import type { BorrowRecord } from '../../../entities/borrow-record';
import type { BorrowEligibility, BorrowRequestInput } from '../types';

export async function checkBorrowEligibility(
  input: BorrowRequestInput,
): Promise<BorrowEligibility> {
  void input;
  void dataverseServices.borrowRecords;
  throw new Error('borrowFlowService.checkBorrowEligibility is not implemented yet.');
}

export async function createBorrowRequest(
  input: BorrowRequestInput,
): Promise<BorrowRecord> {
  void input;
  void dataverseServices.borrowRecords;
  throw new Error('borrowFlowService.createBorrowRequest is not implemented yet.');
}
