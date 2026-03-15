export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  createdBy: string;
}

export interface EventFormData {
  title: string;
  description: string;
  date: string;
}

export interface PaginationResult<T> {
  data: T[];
  totalPages: number;
  currentPage: number;
  totalItems: number;
}
