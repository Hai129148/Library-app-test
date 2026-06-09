export interface BorrowRequestInput {
  bookId: string;
  patronId: string;
}

export interface BorrowEligibility {
  canBorrow: boolean;
  reason?: 'quota_exceeded' | 'book_not_available';
}
