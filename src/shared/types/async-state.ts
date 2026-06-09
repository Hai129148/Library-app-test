export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';

export interface AsyncState<TData, TError = string> {
  status: AsyncStatus;
  data?: TData;
  error?: TError;
}
