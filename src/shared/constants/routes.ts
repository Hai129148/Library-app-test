export const AppRoutes = {
  Login: '/login',
  Register: '/register',
  Catalog: '/catalog',
  BookDetail: '/catalog/:bookId',
  BorrowRequests: '/borrow-requests',
  LibrarianDashboard: '/librarian-dashboard',
  Returns: '/returns',
  Forbidden: '/403',
} as const;

export type AppRoute = (typeof AppRoutes)[keyof typeof AppRoutes];
