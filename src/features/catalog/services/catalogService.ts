import { dataverseServices } from '../../../shared/api/dataverse';
import type { CatalogFilters, CatalogPage } from '../types';

export async function searchBooks(
  filters: CatalogFilters,
): Promise<CatalogPage> {
  void filters;
  void dataverseServices.books;
  throw new Error('catalogService.searchBooks is not implemented yet.');
}
