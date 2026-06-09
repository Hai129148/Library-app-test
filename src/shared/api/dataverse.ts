import {
  ContactsService,
  Cr_appcredentialsService,
  Cr_authorsService,
  Cr_bookcopiesService,
  Cr_booksService,
  Cr_borrowrecordsService,
  Cr_categoriesService,
  SystemusersService,
} from '../../generated';

export const dataverseServices = {
  appCredentials: Cr_appcredentialsService,
  authors: Cr_authorsService,
  bookCopies: Cr_bookcopiesService,
  books: Cr_booksService,
  borrowRecords: Cr_borrowrecordsService,
  categories: Cr_categoriesService,
  contacts: ContactsService,
  systemUsers: SystemusersService,
} as const;
