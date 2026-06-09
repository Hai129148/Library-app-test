export interface ApprovalInput {
  borrowRecordId: string;
  bookCopyId: string;
}

export interface RejectionInput {
  borrowRecordId: string;
  reason: string;
}
