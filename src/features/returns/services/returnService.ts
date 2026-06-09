import { dataverseServices } from '../../../shared/api/dataverse';
import type { BorrowRecord } from '../../../entities/borrow-record';
import type { ReturnCompletionInput, ReturnLookupInput } from '../types';

export async function findActiveBorrowRecord(
  input: ReturnLookupInput,
): Promise<BorrowRecord> {
  void input;
  void dataverseServices.borrowRecords;
  throw new Error('returnService.findActiveBorrowRecord is not implemented yet.');
}

export async function completeReturn(
  input: ReturnCompletionInput,
): Promise<BorrowRecord> {
  void input;
  void dataverseServices.bookCopies;
  void dataverseServices.borrowRecords;
  throw new Error('returnService.completeReturn is not implemented yet.');
}
