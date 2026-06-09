export interface BookSummary {
  id: string;
  title: string;
  isbn?: string;
  authorName?: string;
  categoryName?: string;
  availableCopies: number;
  coverImageUrl?: string;
}

export interface BookDetail extends BookSummary {
  description?: string;
  publisher?: string;
  publishedYear?: number;
}
