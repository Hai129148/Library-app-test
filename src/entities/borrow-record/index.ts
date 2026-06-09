export const BorrowRecordStatuses = {
  Pending: 200000000,
  Active: 200000001,
  Returned: 200000002,
  Rejected: 200000003,
} as const;

export type BorrowRecordStatus =
  (typeof BorrowRecordStatuses)[keyof typeof BorrowRecordStatuses];

export interface BorrowRecord {
  id: string;
  bookCopyId: string;
  patronId: string;
  borrowDate: string;
  dueDate: string;
  returnDate?: string;
  status: BorrowRecordStatus;
  fineAmount?: number;
  notes?: string;
}
