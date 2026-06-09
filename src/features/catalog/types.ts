import type { BookSummary } from '../../entities/book';

export interface CatalogFilters {
  keyword: string;
  categoryId?: string;
  page: number;
  pageSize: number;
}

export interface CatalogPage {
  books: BookSummary[];
  total: number;
}
