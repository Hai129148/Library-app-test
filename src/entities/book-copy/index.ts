export const BookCopyStatuses = {
  Available: 100000000,
  Borrowed: 100000001,
  Maintenance: 100000002,
} as const;

export type BookCopyStatus =
  (typeof BookCopyStatuses)[keyof typeof BookCopyStatuses];

export interface BookCopy {
  id: string;
  bookId: string;
  barcode: string;
  status: BookCopyStatus;
}
