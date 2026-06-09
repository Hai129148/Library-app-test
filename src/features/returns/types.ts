export interface ReturnLookupInput {
  barcode: string;
}

export interface ReturnCompletionInput {
  borrowRecordId: string;
  collectedFineAmount?: number;
}
