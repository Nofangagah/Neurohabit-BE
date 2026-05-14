export interface GlobalResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export type GlobalResponseList<T = unknown> = GlobalResponse<T[]>;